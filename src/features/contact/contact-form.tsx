'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CONTACT_CONSENT_TEXT, type ContactFormValues, contactFormSchema } from '@/types/contact';
import { contato } from '@/content/copy';
import { trackEvent } from '@/lib/analytics';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      nome: '',
      empresa: '',
      email: '',
      telefone: '',
      cidade: '',
      estado: '',
      mensagem: '',
      consentimento: false as unknown as true,
    },
  });

  useEffect(() => {
    trackEvent('contact_started', {});
  }, []);

  function onSubmit() {
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-md border border-border bg-card p-6 text-center text-foreground"
      >
        <p className="font-medium">{contato.confirmacaoDemonstrativa}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="nome">Nome</Label>
          <Input id="nome" {...register('nome')} aria-invalid={Boolean(errors.nome)} />
          {errors.nome ? <p className="text-sm text-destructive">{errors.nome.message}</p> : null}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="empresa">Empresa</Label>
          <Input id="empresa" {...register('empresa')} aria-invalid={Boolean(errors.empresa)} />
          {errors.empresa ? (
            <p className="text-sm text-destructive">{errors.empresa.message}</p>
          ) : null}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" type="email" {...register('email')} aria-invalid={Boolean(errors.email)} />
          {errors.email ? <p className="text-sm text-destructive">{errors.email.message}</p> : null}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="telefone">Telefone ou WhatsApp (opcional)</Label>
          <Input id="telefone" {...register('telefone')} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cidade">Cidade (opcional)</Label>
          <Input id="cidade" {...register('cidade')} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="estado">Estado (opcional)</Label>
          <Input id="estado" {...register('estado')} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="mensagem">Mensagem (opcional)</Label>
        <Textarea id="mensagem" rows={4} {...register('mensagem')} />
      </div>

      <div className="flex items-start gap-2">
        <Controller
          name="consentimento"
          control={control}
          render={({ field }) => (
            <Checkbox
              id="consentimento"
              checked={field.value === true}
              onCheckedChange={(checked) => field.onChange(checked)}
            />
          )}
        />
        <Label htmlFor="consentimento" className="cursor-pointer text-sm font-normal">
          {CONTACT_CONSENT_TEXT}
        </Label>
      </div>
      {errors.consentimento ? (
        <p className="text-sm text-destructive">{errors.consentimento.message}</p>
      ) : null}

      <Button type="submit" disabled={isSubmitting}>
        Enviar
      </Button>
    </form>
  );
}
