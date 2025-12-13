import { registerAttendee } from '@/actions/attendance';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAttendeeStore } from '@/store/useAttendeeStore';
import { WebinarStatusEnum } from '@prisma/client';
import React, { useState } from 'react'

type Props = {
    webinarId: string;
    webinarStatus: WebinarStatusEnum;
    onRegistered?: () => void;
}

const WaitListComponent = ({
    webinarId,
    webinarStatus,
    onRegistered
}: Props) => {

    const [isopen, setIsopen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');

    const setAttendee=useAttendeeStore();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(false);
        try {
        const res=await registerAttendee({
            email,
            name, 
            webinarId,
        })

        if(!res.success){
            throw new Error(res.message || 'Registration failed');
        }

        // if(res.data?.user){
        //    setAttendee({
        //      id:res.data.user.id,
        //     name:res.data.user.name,
        //     email:res.data.user.email,
        //     callStatus:'PENDING',
        //    })        
        // }
        } catch (error) {
            
        }
    }

    const buttonText = () => {
        switch (webinarStatus) {
            case WebinarStatusEnum.SCHEDULED:
                return 'Get Reminder'
            case WebinarStatusEnum.WAITING_ROOM:
                return 'Get Reminder'
            case WebinarStatusEnum.LIVE:
                return 'Join Webinar'
            default:
                return 'Register'
        }
    }

    return (
        <Dialog
            open={isopen}
            onOpenChange={setIsopen}
        >
            <DialogTrigger asChild>
                <Button
                    className={`
    ${webinarStatus === WebinarStatusEnum.LIVE
                            ? 'bg-red-600 hover:bg-red-700'
                            : 'bg-primary hover:bg-primary/90'
                        } rounded-md px-4 py-2 text-primary-foreground text-sm font-semibold`
                    }
                >
                    {webinarStatus === WebinarStatusEnum.LIVE && (
                        <span className="mr-2 h-2 w-2 bg-white rounded-full animate-pulse"></span>
                    )}
                    {buttonText()}
                </Button>
            </DialogTrigger>
            <DialogContent
                className="border-0 bg-transparent"
                isHideCloseButton={true}
            >
                <DialogHeader className="justify-center items-center border border-input rounded-xl p-4 bg-background">
                    <DialogTitle className="text-center text-lg font-semibold mb-4">
                        {webinarStatus === WebinarStatusEnum.LIVE
                            ? 'Join the Webinar'
                            : 'Join the Waitlist'
                        }
                    </DialogTitle>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
                    </form>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}

export default WaitListComponent