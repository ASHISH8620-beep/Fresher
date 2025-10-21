import mongoose from 'mongoose';

export async function withTransaction(work, options = {}) {
  const session = await mongoose.startSession();
  try {
    let result;
    await session.withTransaction(async () => {
      result = await work(session);
    }, {
      readConcern: { level: 'local' },
      writeConcern: { w: 'majority' },
      ...options,
    });
    return result;
  } finally {
    await session.endSession();
  }
}
