import React from 'react'
import {User} from '@prisma/client';
import { WebinarWithPresenter } from '@/lib/type';
import { User as StreamUser, StreamVideo, StreamVideoClient } from '@stream-io/video-react-sdk';
import CustomLivestreamPlayer from './CustomLivestreamPlayer';

type Props = {
    apiKey: string;
    token:string;
    callId: string;
    webinar: WebinarWithPresenter;
    user: User;
}

const hostUser:StreamUser={ id: process.env.NEXT_PUBLIC_STREAM_USER_ID!, name: 'Host User'};

const LiveStreamState = ({
    apiKey,
    token,
    callId,
    webinar,
    user
}: Props) => {

    const client=new StreamVideoClient({apiKey, token, user: hostUser});
  return (
    <StreamVideo client={client}>
      <CustomLivestreamPlayer
      callId={callId}
      callType="livestream"
      webinar={webinar}
      token={token}
      username={user.name || 'Guest'}
      />
    </StreamVideo>
  )
}

export default LiveStreamState