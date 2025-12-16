'use server';

import { StreamChat } from 'stream-chat';

export async function generateStreamChatToken(userId: string) {
  try {
    const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;
    const apiSecret = process.env.STREAM_SECRET;

    if (!apiKey || !apiSecret) {
      throw new Error('Stream API credentials not configured');
    }

    const serverClient = StreamChat.getInstance(apiKey, apiSecret);
    const token = serverClient.createToken(userId);

    return {
      success: true,
      token,
    };
  } catch (error) {
    console.error('Error generating Stream Chat token:', error);
    return {
      success: false,
      error: 'Failed to generate chat token',
      token: null,
    };
  }
}
