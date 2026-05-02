import { createKafkaConsumer } from '../../config/kafka.js';
import { logger } from '../../shared/utils/logger.js';
import { RequestSqlRepository } from '../request/infrastructure/request.sql.repository.js';
import { REQUEST_STATUS } from '../../shared/constants/request-status.js';

const requestRepository = new RequestSqlRepository();

export async function startFinanceCreditNoteIssuedConsumer() {
  const consumer = createKafkaConsumer('rms-finance-credit-note-issued-consumer');

  await consumer.connect();

  await consumer.subscribe({
    topic: 'finance.credit-note.issued',
    fromBeginning: false
  });

  await consumer.run({
    eachMessage: async ({ topic, message }) => {
      const payload = JSON.parse(message.value.toString());

      logger.info({ topic, payload }, 'Finance credit note issued received');

      const request = await requestRepository.findById(payload.requestId);

      if (!request) {
        logger.warn({ requestId: payload.requestId }, 'Request not found');

        return;
      }

      await requestRepository.updateStatus(payload.requestId, {
        fromStatus: request.status,
        toStatus: REQUEST_STATUS.CREDIT_NOTE_ISSUED,
        action: 'finance_credit_note_issued',
        comment: `Nota de crédito emitida: ${payload.creditNoteNumber}`,
        userId: 'finance-service',
        creditNoteNumber: payload.creditNoteNumber
      });
    }
  });
}
