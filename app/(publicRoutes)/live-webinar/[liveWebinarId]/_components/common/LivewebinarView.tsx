import { WebinarWithPresenter } from '@/lib/type';
import React from 'react'

type Props = {
    showChat: boolean;
    setShowChat: (show: boolean) => void;
    webinar: WebinarWithPresenter;
    isHost?: boolean;
    username: string;
    userId: string;
    userToken: string;
}

const LivewebinarView = ({
    showChat,
    setShowChat,
    webinar,
    isHost,
    username,
    userId,
    userToken
}: Props) => {
  return (
    <div>LivewebinarView</div>
  )
}

export default LivewebinarView