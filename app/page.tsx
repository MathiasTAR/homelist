import { Card } from "@heroui/react";
import { Login } from "./components/Login"; 

export default function Home() {
  return (
    <>
      <main className="min-h-[calc(95vh-var(--ui-header-height))] flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 shadow-lg">
          
          <div className="flex items-center gap-2">
            <img className="w-22 h-22 object-contain" src="favicon2.ico" alt="HomeList Logo Entrada" />
            <div className="flex flex-col">
              <h2 className="text-2xl font-bold">Bem-vindo de volta!</h2>
              <p>Faça login para continuar</p>
            </div>
          </div>

          <Login />
        </Card>
      </main>
    </>
  );
}