import { BlockId, TestQuestion } from '../../types';
import { ATA24_TESTS } from './ata24Tests';
import { ATA28_TESTS } from './ata28Tests';
import { ATA27_TESTS } from './ata27Tests';
import { ATA6X7X_TESTS } from './ata6x7xTests';
import { GENERAL_TESTS } from './generalTests';

export const ALL_TEST_QUESTIONS: TestQuestion[] = [
  ...ATA24_TESTS,
  ...ATA28_TESTS,
  ...ATA27_TESTS,
  ...ATA6X7X_TESTS,
  ...GENERAL_TESTS,
];

export const TEST_QUESTIONS_BY_BLOCK: Record<BlockId, TestQuestion[]> = {
  ata24: ATA24_TESTS,
  ata28: ATA28_TESTS,
  ata27: ATA27_TESTS,
  ata6x7x: ATA6X7X_TESTS,
  general: GENERAL_TESTS,
};

export { ATA24_TESTS, ATA28_TESTS, ATA27_TESTS, ATA6X7X_TESTS, GENERAL_TESTS };
