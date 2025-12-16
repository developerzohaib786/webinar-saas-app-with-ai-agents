import { Call, StreamCall, useStreamVideoClient } from '@stream-io/video-react-sdk';
import React, { useEffect, useState } from 'react'
import { WebinarWithPresenter } from '@/lib/type';
import LivewebinarView from '../common/LivewebinarView';

type Props = {
    callId: string;
    callType: string;
    webinar: any;
    token: string;
    username: string;
}

const CustomLivestreamPlayer = ({
    callId,
    callType,
    webinar,
    token,
    username
}: Props) => {

    const client = useStreamVideoClient();
    const [call, setCall] = useState<Call>();
    const [showChat, setShowChat] = useState(true);

    useEffect(() => {
        if (!client) return

        const myCall = client.call(callType, callId)
        setCall(myCall)
        myCall.join().catch((e) => {
            console.error('Failed to join call', e)
        })

        return () => {
            myCall.leave().catch((e) => {
                console.error('Failed to leave call', e)
            })
            setCall(undefined)
        }
    }, [client, callId, callType])

    if(!call) return null

    return (
        <StreamCall call={call}>
            <LivewebinarView
            showChat={showChat}
            setShowChat={setShowChat}
            webinar={webinar}
            isHost={true}
            username={username}
            userId={process.env.NEXT_PUBLIC_STREAM_USER_ID!}
            userToken={token}
            />
        </StreamCall>
    )
}

export default CustomLivestreamPlayer