import React from 'react'

type Props = {
    apiKey: string;
    token: string;
    callId: string;
    user: any;
    error: string | null;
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
    <div>RenderWebinar</div>
  )
}

export default RenderWebinar