import { currentUser } from '@clerk/nextjs/server';
import { User, WebinarStatusEnum } from '@prisma/client';
import React from 'react'
import WebinarUpcomingState from './UpcomingWebinar/WebinarUpcomingState';

type Props = {
    apiKey: string;
    token: string;
    callId: string;
    user: User | null;
    error: string | undefined;
    webinar: any;
}

const RenderWebinar = ({
    apiKey,
    token,
    callId,
    user,
    error,
    webinar
}: Props) => {
  return (
    <React.Fragment>
      {webinar.webinarStatus === WebinarStatusEnum.SCHEDULED ? (
        <WebinarUpcomingState
      webinar={webinar}
      currentUser={user || null}
      />
      ) : 'current webinar state component'}
      </React.Fragment>
  )
}

export default RenderWebinar