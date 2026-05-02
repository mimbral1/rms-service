import { logger } from '../../shared/utils/logger.js';

import { startCsxCaseCreatedConsumer } from './csx-case-created.consumer.js';
import { startOmsOrderUpdatedConsumer } from './oms-order-updated.consumer.js';
import { startFinanceCreditNoteIssuedConsumer } from './finance-credit-note-issued.consumer.js';
import { startWmsReturnReceivedConsumer } from './wms-return-received.consumer.js';
import { startInventoryReturnProcessedConsumer } from './inventory-return-processed.consumer.js';

export async function startConsumers() {
  try {
    await Promise.all([
      startCsxCaseCreatedConsumer(),
      startOmsOrderUpdatedConsumer(),
      startFinanceCreditNoteIssuedConsumer(),
      startWmsReturnReceivedConsumer(),
      startInventoryReturnProcessedConsumer()
    ]);

    logger.info('RMS consumers started');
  } catch (error) {
    logger.error({
      error: error.message
    }, 'Failed to start RMS consumers');
  }
}
