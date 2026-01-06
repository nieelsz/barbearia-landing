"use server";

import { z } from "zod";

const bookingSchema = z.object({
  name: z.string().min(2, { message: "O nome deve ter pelo menos 2 caracteres." }),
  phone: z.string().min(10, { message: "Por favor, insira um número de telefone válido." }),
  service: z.string({ required_error: "Por favor, selecione um serviço." }),
});

export async function submitBooking(prevState: any, formData: FormData) {
  const validatedFields = bookingSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    service: formData.get("service"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Erro de validação.",
      success: false,
    };
  }

  const { name, phone, service } = validatedFields.data;

  try {
    // ========================================================================
    // COMENTÁRIO PARA O DESENVOLVEDOR:
    // Este é o local para conectar com o Firebase Firestore.
    // Você pode importar o `db` do seu arquivo de configuração do Firebase
    // e usar `addDoc` para salvar os dados do agendamento.
    //
    // Exemplo:
    //
    // import { db } from './firebase-config'; // ajuste o caminho
    // import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
    //
    // await addDoc(collection(db, "agendamentos"), {
    //   name: name,
    //   phone: phone,
    //   service: service,
    //   createdAt: serverTimestamp()
    // });
    //
    // ========================================================================
    
    console.log("Agendamento recebido:", { name, phone, service });

    // Simular um atraso de rede
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
      message: `Obrigado, ${name}! Seu agendamento para ${service} foi recebido.`,
      success: true,
      errors: {},
    };
  } catch (error) {
    console.error("Erro ao salvar agendamento:", error);
    return {
      message: "Ocorreu um erro ao tentar agendar. Por favor, tente novamente mais tarde.",
      success: false,
      errors: {},
    };
  }
}
