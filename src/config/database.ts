import mongoose from 'mongoose';

export const connectToDatabase = 
  async (): Promise<void> => {

    const mongoURI = 
      process.env.MONGODB_URI;

    if ( !mongoURI ) {
      throw new Error(
        "MONGODB_URI environment is required"
      );
    }
    
    await mongoose.connect(mongoURI);

    console.log(
      "MongoDB connected successfully"
    );
  };