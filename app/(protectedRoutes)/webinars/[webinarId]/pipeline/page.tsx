import PageHeader from '@/components/ui/ReuseableComponents/PageHeader'
import { HomeIcon, WebcamIcon, FileText } from 'lucide-react'
import React from 'react'

type Props = {
  params: Promise<{
    webinarId: string
  }>
}

const page = async ({ params }: Props) => {
  const { webinarId } = await params
  //TODO show real data
  return (
    <div className="w-full flex flex-col gap-8">
      <PageHeader
        leftIcon={<HomeIcon className="w-3 h-3" />}
        mainIcon={<FileText className="w-12 h-12" />}
        rightIcon={<FileText className="w-4 h-4" />}
        heading='Keep track of all of your customers'
        placeholder='Search name, tag, or email'
      />
    {/* <div className="flex overflow-x-auto pb-4 gap-4 md:gap-6">
    {Object.entries(pipelineData.data).map(([columnType, columnData]) => (
    <PipelineLayout
      key={columnType}
      title={formatColumnTitle(columnType as AttendedTypeEnum)}
      count={columnData.count}
      users={columnData.users}
      tags={pipelineData.webinarTags}
    />
  ))}
</div> */}
    </div>
  )
}

export default page