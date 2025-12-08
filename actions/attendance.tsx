'use server';
import {AttendanceData} from '@/lib/type';
import { AttendanceStatusEnum as AttendedTypeEnum, CtaTypeEnum } from '@prisma/client';
import { prisma as prismaClient } from '@/lib/prismaClient';
import { revalidatePath } from 'next/cache';

export const getWebinarAttendance = async (
    webinarId: string,
    options: {
        includeUsers?: boolean
        userLimit?: number
    } = { includeUsers: true, userLimit: 100 }
) => {
    try {
        const webinar = await prismaClient.webinar.findUnique({
            where: { id: webinarId },
            select: {
                id: true,
                ctaType: true,
                tags: true,
                _count: {
                    select: {
                        attendances: true,
                    },
                },
            },
        });

        if (!webinar) {
            return {
                success: false,
                status: 404,
                error: 'Webinar not found',
            }
        }

        const attendanceCounts = await prismaClient.attendance.groupBy({
            by: ['status'],
            where: {
                webinarId,
            },
            _count: true,
        });

        const result: Record<AttendedTypeEnum, AttendanceData> = {} as
            Record<
                AttendedTypeEnum,
                AttendanceData
            >;

        for (const type of Object.values(AttendedTypeEnum)) {
            if (
                type === AttendedTypeEnum.ADDED_TO_CART &&
                webinar.ctaType !== CtaTypeEnum.BOOK_A_CALL
            ) {
                continue;
            }

            if (
                type === AttendedTypeEnum.BREAK_OUT_ROOM &&
                webinar.ctaType !== CtaTypeEnum.BOOK_A_CALL
            ) {
                continue;
            }

            const countItem = attendanceCounts.find((item) => {
                if (
                    webinar.ctaType === CtaTypeEnum.BOOK_A_CALL &&
                    type === AttendedTypeEnum.BREAK_OUT_ROOM &&
                    item.status === AttendedTypeEnum.ADDED_TO_CART
                ) {
                    return true
                }
                return item.status === type
            })

            result[type] = {
                count: countItem ? (countItem._count as number) : 0,
                users: [],
            }
        }

        if (options.includeUsers) {
            for (const type of Object.values(AttendedTypeEnum)) {
                if(
                    (
                        type === AttendedTypeEnum.ADDED_TO_CART &&
                        webinar.ctaType !== CtaTypeEnum.BOOK_A_CALL
                    ) || (
                        type === AttendedTypeEnum.BREAK_OUT_ROOM &&
                        webinar.ctaType !== CtaTypeEnum.BOOK_A_CALL
                    )
                ){
                    continue;
                }
                    const queryType=
                    webinar.ctaType===CtaTypeEnum.BOOK_A_CALL &&
                    type===AttendedTypeEnum.BREAK_OUT_ROOM 
                    ? AttendedTypeEnum.ADDED_TO_CART
                    : type;
                    
                    if(result[type].count>0){
                        const attendees = await prismaClient.attendance.findMany({
                            where: {
                                webinarId,
                                status: queryType,
                            },
                            include: {
                                attendee: true,
                            },
                            take: options.userLimit,
                            orderBy: { 
                                registeredAt: 'desc',
                            },
                        });

                        result[type].users = attendees.map((attendance: any)=>({
                            id: attendance.attendee.id,
                            name: attendance.attendee.name,
                            email: attendance.attendee.email,
                            attendedAt: attendance.attendedAt || attendance.registeredAt,
                            stripeConnectId: null,
                            callStatus: attendance.attendee.callStatus,
                        })) as any;
                    }
                }
            }
    
            // revalidatePath(`/webinars/${webinarId}/pipelines`);
            return{
                success: true,
                data:result,
                ctaTypeEnum:webinar.ctaType,
                webinarTags:webinar.tags || [],
            }
        } catch (error) {
            console.error('Error fetching webinar attendance:', error)
            return {
                success: false,
                status: 500,
                error: 'Internal Server Error',
            }
        }
    }