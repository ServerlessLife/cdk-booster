import * as lambda from 'aws-cdk-lib/aws-lambda';

/**
 * Lambda runtime used by all test functions.
 * Override with the LAMBDA_RUNTIME env variable (e.g. "nodejs22.x") to test
 * with older aws-cdk-lib versions that do not know the newest runtime.
 * Constructed by name (same as the static Runtime.NODEJS_XX_X constants),
 * so the code compiles against old aws-cdk-lib versions too.
 */
export const lambdaRuntime = new lambda.Runtime(
  process.env.LAMBDA_RUNTIME || 'nodejs26.x',
  lambda.RuntimeFamily.NODEJS,
  { supportsInlineCode: true },
);
