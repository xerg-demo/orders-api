import { SQSClient, SendMessageCommand } from "@aws-sdk/client-sqs";

const sqs = new SQSClient({ region: process.env.AWS_REGION });

// Read by fulfillment-worker (github.com/xerg-demo/fulfillment-worker)
export async function enqueueFulfillment(orderId: string, customerId: string) {
  await sqs.send(
    new SendMessageCommand({
      QueueUrl: process.env.FULFILLMENT_QUEUE_URL,
      MessageBody: JSON.stringify({ type: "order.created", orderId, customerId }),
    }),
  );
}
