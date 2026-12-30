import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, Navigate, useNavigate } from "react-router";
import { api, ErroApi } from "@/compartilhado/api/cliente";
import { useSessao } from "@/modulos/sessao/sessao";
import { AcessoGoogle } from "@/modulos/sessao/AcessoGoogle";
import { Municipio } from "@/modulos/municipios/Municipio";
import { Campo } from "@/compartilhado/interface/Campo";
import { Botao } from "@/compartilhado/interface/Botao";

const cadastro = z.object({
  nome: z
    .string()
    .trim()
    .min(1, "Informe seu nome.")
    .max(150, "Use até 150 caracteres."),
  email: z
    .string()
    .trim()
    .max(254, "Use até 254 caracteres.")
    .pipe(z.email({ error: "Informe um e-mail válido." })),
  senha: z
    .string()
    .max(4096, "Use até 4096 caracteres.")
    .refine((s) => !!s.trim(), "Informe a senha."),
  prefeitura_id: z.string().regex(/^[1-9]\d*$/, "Selecione seu município."),
});
export function Cadastro() {
  const navegar = useNavigate();
  const { conta } = useSessao();
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(cadastro),
    defaultValues: { prefeitura_id: "" },
  });
  if (conta) return <Navigate replace to="/" />;
  async function enviar(valores: z.infer<typeof cadastro>) {
    try {
      await api.POST("/api/v1/cidadaos/", {
        body: { ...valores, prefeitura_id: Number(valores.prefeitura_id) },
      });
      navegar("/", { replace: true, state: { cadastro: true } });
    } catch (erro) {
      if (
        erro instanceof ErroApi &&
        erro.campos &&
        typeof erro.campos === "object"
      ) {
        let associado = false;
        for (const campo of cadastro.keyof().options) {
          const mensagens = Reflect.get(erro.campos, campo);
          const mensagem = Array.isArray(mensagens)
            ? mensagens.join(" ")
            : mensagens;
          if (typeof mensagem === "string") {
            setError(campo, { message: mensagem }, { shouldFocus: !associado });
            associado = true;
          }
        }
        if (associado) return;
      }
      setError("root", {
        message:
          erro instanceof ErroApi
            ? erro.message
            : "Não foi possível confirmar o cadastro. Verifique a conexão antes de tentar novamente.",
      });
    }
  }
  return (
    <>
      <AcessoGoogle />
      <form className="grid gap-4" noValidate onSubmit={handleSubmit(enviar)}>
        <h2 className="text-2xl font-bold">Crie sua conta</h2>
        <Campo
          rotulo="Nome completo"
          autoComplete="name"
          required
          {...register("nome")}
          erro={errors.nome?.message}
        />
        <Campo
          rotulo="E-mail"
          type="email"
          autoComplete="email"
          required
          {...register("email")}
          erro={errors.email?.message}
        />
        <Campo
          rotulo="Senha"
          type="password"
          autoComplete="new-password"
          required
          {...register("senha")}
          erro={errors.senha?.message}
        />
        <Controller
          control={control}
          name="prefeitura_id"
          render={({ field, fieldState }) => (
            <Municipio
              valor={field.value}
              selecionar={field.onChange}
              erro={fieldState.error?.message}
            />
          )}
        />
        {errors.root && (
          <p role="alert" className="text-erro">
            {errors.root.message}
          </p>
        )}
        <Botao type="submit" pendente={isSubmitting}>
          Criar conta
        </Botao>
        <Link
          to="/"
          className="text-center font-semibold text-acao hover:underline"
        >
          Já tenho conta. Entrar
        </Link>
      </form>
    </>
  );
}
