"use client";
import { useRouter } from "next/navigation";
import { Button, Form, Label, TextField, InputGroup, FieldError } from "@heroui/react";
import { createClient } from "../utils/supabase/client";
import { Icon } from "@iconify/react";

export function Login() {
  const router = useRouter();
  const supabase = createClient();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries()) as Record<string, string>;

    const userEmail = `${data.Name.trim().toLowerCase()}@temp.com`;
    const userPassword = data.Password; 

    // Tentar Logar
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: userEmail,
      password: userPassword,
    });

    console.log("Tentando logar com:", userEmail, userPassword);

    // Se falhar tenta cadastrar
    if (signInError) {
      if (signInError.message === "Invalid login credentials") {
         const { error: signUpError } = await supabase.auth.signUp({
           email: userEmail,
           password: userPassword,
         });

         if (signUpError) {
           console.log("Erro: Senha incorreta ou falha no cadastro.");
           return;
         }
      } else {
        console.log("Erro ao fazer login:", signInError.message);
        return;
      }
    }

    // Guardar o nome para exibir no Dashboard e redirecionar
    localStorage.setItem("user_name", data.Name);
    router.push("/todolist");
  };

  return (
    <Form className="flex w-full flex-col gap-4" onSubmit={onSubmit}>
      {/* Campo Nome */}
      <TextField variant="secondary" isRequired name="Name" minLength={3} >
        <Label>Nome</Label>
        <InputGroup>
          <InputGroup.Prefix><Icon icon="pixelarticons:avatar-circle" width="24" /></InputGroup.Prefix>
          <InputGroup.Input placeholder="Digite seu nome" />
        </InputGroup>
        <FieldError />
      </TextField>

      {/* Campo Senha */}
      <TextField variant="secondary" isRequired minLength={6} name="Password" type="Password">
        <Label>Senha</Label>
        <InputGroup>
          <InputGroup.Prefix><Icon icon="pixelarticons:lock" width="24" /></InputGroup.Prefix>
          <InputGroup.Input placeholder="***********" />
        </InputGroup>
        <FieldError />
      </TextField>


      <div className="flex gap-2">
        <Button type="submit" variant="primary">Entrar</Button>
        <Button type="reset" variant="secondary">Limpar</Button>
      </div>
    </Form>
  );
}