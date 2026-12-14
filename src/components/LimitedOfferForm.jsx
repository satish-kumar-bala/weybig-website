import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Please enter a valid email address')
});
function LimitedOfferForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [globalError, setGlobalError] = useState('');
  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting
    }
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: ''
    }
  });
  const onSubmit = async data => {
    try {
      setGlobalError('');
      await pb.collection('limited_offers').create({
        name: data.name,
        email: data.email
      }, {
        $autoCancel: false
      });
      setIsSuccess(true);
      reset();
    } catch (err) {
      console.error('Failed to submit offer request:', err);
      setGlobalError('Something went wrong. Please try again later.');
    }
  };
  if (isSuccess) {
    return <div className="flex flex-col items-center justify-center p-8 bg-primary/5 rounded-2xl border border-primary/20 text-center animate-in fade-in zoom-in duration-300">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <CheckCircle2 className="h-6 w-6 text-primary" />
        </div>
        <h3 className="text-xl font-bold mb-2">Thank you!</h3>
        <p className="text-muted-foreground">
          We'll send you the offer code soon and notify you on launch day.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setIsSuccess(false)}>
          Submit another request
        </Button>
      </div>;
  }
  return <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {globalError && <div className="p-4 bg-destructive/10 text-destructive rounded-lg flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
          <p className="text-sm font-medium">{globalError}</p>
        </div>}

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" placeholder="Maya Chen" className={`bg-background text-foreground ${errors.name ? 'border-destructive focus-visible:ring-destructive' : ''}`} {...register('name')} disabled={isSubmitting} />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" type="email" placeholder="maya@example.com" className={`bg-background text-foreground ${errors.email ? 'border-destructive focus-visible:ring-destructive' : ''}`} {...register('email')} disabled={isSubmitting} />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <Button type="submit" className="w-full transition-all duration-200 active:scale-[0.98]" disabled={isSubmitting}>
        {isSubmitting ? <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Submitting...
          </> : 'Get the offer code'}
      </Button>
    </form>;
}
export default LimitedOfferForm;
