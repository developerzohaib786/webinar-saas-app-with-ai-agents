'use client';
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useWebinarStore } from '@/store/useWebinarStore';
import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';
import { CalendarIcon } from 'lucide-react';
import {Button} from '@/components/ui/button';
import {
  Popover,
  PopoverTrigger,
} from '@/components/ui/popover';
import { format } from 'date-fns';
import { PopoverContent } from '@radix-ui/react-popover';
import { Calendar } from '@/components/ui/calendar';

type Props = {}



const BasicInfoStep = (props: Props) => {
  const { formData, updateBasicInfoField, getStepValidationErrors } = useWebinarStore();

  const { webinarName, description, date, time, timeFormat } = formData.basicInfo;
  const errors = getStepValidationErrors('basicInfo');

  const handleChange =
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      updateBasicInfoField(name as keyof typeof formData.basicInfo, value);
    }

  const handleDateChange = (newDate: Date) => {
    updateBasicInfoField('date', newDate);
  }

  return (
    <div>
      <div className="space-y-2">
        <Label
          htmlFor="webinarName"
          className={errors.webinarName ? 'text-red-400' : ''}
        >
          Webinar name <span className="text-red-400">*</span>
        </Label>
        <Input
          id="webinarName"
          name="webinarName"
          value={webinarName || ''}
          onChange={handleChange}
          placeholder="Introduction to Mochi"
          className={cn(
            'bg-background/50 border border-input',
            errors.webinarName && 'border-red-400 focus-visible:ring-red-400'
          )}
        />

        {errors.webinarName && (
          <p className="text-sm text-red-400">{errors.webinarName}</p>
        )}
      </div>
      <div className="space-y-2">
        <label
          htmlFor="description"
          className={errors.description ? 'text-red-400' : ''}
        >
          Description <span className="text-red-400">*</span>
        </label>
        <Textarea
          id="description"
          name="description"
          value={description || ''}
          onChange={handleChange}
          placeholder="Tell customers what your webinar is about"
          className={cn(
            'min-h-[100px] bg-background/50 border border-input',
            errors.description && 'border-red-400 focus-visible:ring-red-400'
          )}
        />
        {errors.description && (
          <p className="text-sm text-red-400">{errors.description}</p>
        )}
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
<div className="space-y-2">
  <label className={errors.date ? 'text-red-400' : ''}>
    Webinar Date <span className="text-red-400">*</span>
  </label>
  <Popover>
    <PopoverTrigger asChild>
      <Button
        variant="outline"
        className={cn(
          'w-full justify-start text-left font-normal bg-background/50 border border-input',
          !date && 'text-gray-500',
          errors.date && 'border-red-400 focus-visible:ring-red-400'
        )}
      >
        <CalendarIcon className="mr-2 h-4 w-4" /> {/* import from "lucide-react" */}
        {date ? format(date, 'PPP') : 'Select date'}
      </Button>
    </PopoverTrigger>
    <PopoverContent className='w-auto p-0 !bg-background/50 border border-input'>
    <Calendar
    mode="single"
    selected={date}
    onSelect={handleChange}
    initialFocus 
    className='bg-background'
    disabled={(date)=>{
      const today=new Date();
      today.setHours(0,0,0,0);
      return date < today;
    }}
    />
    </PopoverContent>
      </Popover>
</div>
      </div>
    </div>
  )
}

export default BasicInfoStep

