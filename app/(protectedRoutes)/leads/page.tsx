import PageHeader from '@/components/ui/ReuseableComponents/PageHeader'
import { FileText, HomeIcon, WebcamIcon } from 'lucide-react'
import React from 'react'

type Props = {}

const page = (props: Props) => {
  return (
    <div className='w-full flex flex-col gap-8'>
         <PageHeader
        leftIcon={<HomeIcon className='w-3 h-3'/>}
        mainIcon={<WebcamIcon className='w-12 h-12'/>}
        rightIcon={<FileText className='w-4 h-4'/>}
        heading='The home to all your customers'
        placeholder='Search Customer...'
       / >
    </div>
  )
}

export default page