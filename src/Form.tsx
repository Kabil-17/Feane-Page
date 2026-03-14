import React from 'react'
import { useForm } from "react-hook-form"
import { Controller } from "react-hook-form"
import { Input } from './components/ui/input';
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Field } from './components/ui/field';
import { Button } from './components/ui/button'
import { useState } from 'react'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import ButtonComp from './ButtonComp';
import { toast } from 'sonner';

const schema = z.object({
    name: z.string().nonempty("Name is required"),
    number: z.string().regex(/^[0-9]{10}$/, "Contact number must be 10 digits"),
    email: z.email("Invalid email adress"),
    persons: z.string().nonempty("Please mention how many persons"),
    date: z.string().nonempty("Please mention date")
})
type FormData = z.infer<typeof schema>


function Form() {
    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors },
        } = useForm<FormData>({
            resolver: zodResolver(schema),
            defaultValues: {
            persons: "",   // important
            },
        });


    const [open, setOpen] = useState(false);
    const onSubmit = (data: FormData) => {
        console.log(data)
        const newBooking = {
            id: Date.now().toString(), ...data
        }
        const existingBooking = JSON.parse(localStorage.getItem("bookingData") || "[]")

        const updatedBooking = [...existingBooking, newBooking]

        localStorage.setItem("bookingData", JSON.stringify(updatedBooking))


        //booking confirmation sonner
        toast.success(`Hi ${data.name}!`,
            { description: "Your table has been reserved successfully", position: "top-center" }
        )

        //reset all inputs
        reset()
        setOpen(false)
    }
    const today = new Date().toISOString().split("T")[0];
    return (
        <>
            <div>

                <AlertDialog open={open} onOpenChange={setOpen}>
                    <AlertDialogTrigger asChild>
                        <ButtonComp className="my-8">Book Now</ButtonComp>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="max-w-md w-full">
                        <AlertDialogHeader>
                            <AlertDialogTitle>Booking Form</AlertDialogTitle>
                        </AlertDialogHeader>
                                <form
                                    className="flex flex-col gap-6"
                                    onSubmit={handleSubmit(onSubmit)}>
                                    <Field>
                                        <Input className="h-13 border border-black/40 placeholder:text-[17px] "
                                            type="text"
                                            {...register("name")} placeholder="Your Name" />
                                    </Field>
                                    {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}

                                    <Field>
                                        <Input className="h-13 w-100 border border-black/40 placeholder:text-[17px] "
                                            {...register("number")}
                                            placeholder="Phone Number" />
                                        {errors.number && <p className="text-red-500 text-sm">{errors.number.message}</p>}
                                    </Field>

                                    <Field>
                                        <Input className="h-13 border border-black/40 placeholder:text-[17px] "
                                            type="text"
                                            {...register("email")} placeholder="Your Email" />
                                        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                                    </Field>

                                    <Field>
                                        <Controller
                                            name="persons"
                                            // defaultValue=""
                                            control={control}
                                            render={({ field }) => (
                                                <>
                                                    <Select
                                                        onValueChange={field.onChange} value={field.value}>
                                                        <SelectTrigger className="h-13 border border-black/40 text-[17px] ">
                                                            <SelectValue placeholder="How Many Persons?" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectGroup>
                                                                {
                                                                    Array.from({ length: 20 }, (_, i) => (
                                                                        <SelectItem
                                                                            key={i + 1}
                                                                            value={(i + 1).toString()}>{i + 1}</SelectItem>
                                                                    ))
                                                                }

                                                            </SelectGroup>
                                                        </SelectContent>
                                                    </Select>
                                                    {errors.persons && (<p className="text-red-500 text-sm">{errors.persons.message}</p>)}
                                                </>
                                            )}
                                        />

                                    </Field>

                                    <Field>
                                        <Input
                                            type='date'
                                            min={today}
                                            className="h-13 border border-black/40 text-[17px]"

                                            {...register("date")}
                                        />
                                        {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}
                                    </Field>


                                    <div className="flex gap-6">
                                        <AlertDialogCancel asChild>
                                            <ButtonComp className="bg-gray-300 w-25 rounded-4xl p-6 text-md">Cancel</ButtonComp>
                                        </AlertDialogCancel>
                                        <ButtonComp 
                                        className="bg-gray-300 text-md hover:bg-gray-200/60 hover:text-black"
                                        type="submit">Submit</ButtonComp>
                                    </div>
                                </form>
                    </AlertDialogContent>
                </AlertDialog>


            </div>
        </>
    )
}

export default Form
