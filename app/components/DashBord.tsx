"use client";
import { useRouter } from "next/navigation";
import { Button, Input, Checkbox, Card, Spinner, Pagination, Modal, Alert } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { createClient } from "../utils/supabase/client";

export function DashBord() {
  const router = useRouter();
  const supabase = createClient();
  
  const [todos, setTodos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [taskInput, setTaskInput] = useState("");
  const [userName, setUserName] = useState("Usuário");
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  // Controle de Paginação
  const [page, setPage] = useState(1);
  const itemsPerPage = 7;
  
  // Cálculo de páginas totais (mínimo 1 para não quebrar o componente)
  const totalPages = Math.max(1, Math.ceil(todos.length / itemsPerPage));

  useEffect(() => {
    const fetchData = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return router.push("/");

      setUserName(localStorage.getItem("user_name") || "Usuário");

      const { data } = await supabase
        .from("todos")
        .select("*")
        .order("inserted_at", { ascending: false });
        
      setTodos(data || []);
      setLoading(false);
    };
    fetchData();
  }, [router, supabase]);

  // Lógica de fatiamento da lista para exibição
  const paginatedTodos = todos.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const addTodo = async (e?: React.FormEvent) => {
    if (e) e.preventDefault(); // Só chama se o evento existir
    if (!taskInput.trim()) return;
    
    const { data: { user } } = await supabase.auth.getUser();
    const { data, error } = await supabase
      .from("todos")
      .insert([{ task: taskInput, user_id: user?.id }])
      .select();

    if (!error && data) {
      setTodos([data[0], ...todos]);
      setTaskInput("");
      setPage(1); // Volta para a primeira página para ver a nova tarefa
    }
  };

  const toggleTodo = async (id: string, status: boolean) => {
    await supabase.from("todos").update({ is_completed: !status }).eq("id", id);
    setTodos(todos.map(t => t.id === id ? { ...t, is_completed: !status } : t));
  };

  const deleteTodo = async (id: string) => {
    await supabase.from("todos").delete().eq("id", id);
    const newTodos = todos.filter(t => t.id !== id);
    setTodos(newTodos);
    
    // Ajuste de página caso a exclusão esvazie a página atual
    const newTotalPages = Math.ceil(newTodos.length / itemsPerPage);
    if (page > newTotalPages && newTotalPages > 0) {
      setPage(newTotalPages);
    }
  };

  const editTodo = async (id: string) => {
    console.log("Editar tarefa com ID:", id);
    alert("🚧 Recurso em construção! Em breve você poderá editar suas tarefas.");
  };

  if (loading) return <div className="h-screen flex items-center justify-center"><Spinner size="lg" /></div>;

  return (
    <div className="flex h-[calc(95vh-80px)] w-full overflow-hidden bg-background">
      
      {/* SIDEBAR LATERAL */}
      <aside className={`${isCollapsed ? "w-20" : "w-72"} transition-all duration-300 border-r border-divider p-4 flex flex-col justify-between bg-content1/20 backdrop-blur-sm`}>
        <div className="space-y-8">
          
          {/* Avatar ao lado do Nome - Header da Sidebar */}
          <div className={`flex items-center ${isCollapsed ? "justify-center flex-col gap-2" : "justify-between"} p-3 bg-content2/50 rounded-2xl border border-default-100 shadow-sm transition-all`}>
            
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold shrink-0">
                {userName?.[0]?.toUpperCase() || "?"}
              </div>
              
              {!isCollapsed && (
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[10px] text-default-400 font-black uppercase tracking-widest">Perfil</span>
                  <h2 className="text-sm font-bold truncate">{userName}</h2>
                </div>
              )}
            </div>

            {/* Botão posicionado à direita */}
            <Button 
              isIconOnly 
              size="md" 
              variant="outline" 
              onPress={() => setIsCollapsed(!isCollapsed)}
              className={`${isCollapsed ? "mt-2" : "ml-2"}font-bold`}>
              <Icon icon={isCollapsed ? "pixelarticons:chevron-right-2" : "pixelarticons:chevron-left-2"}/>
            </Button>
          </div>

          {/* Formulário de Input com Modal */}
          <form onSubmit={addTodo}>
            <Modal onOpenChange={(open) => { if (!open) setTaskInput(""); }}>
              <Modal.Trigger>
                <Button className="flex w-full" variant="primary" isIconOnly={isCollapsed}>
                  <Icon icon="pixelarticons:plus" width="24" />
                  {!isCollapsed && "Nova Tarefa"}
                </Button>
              </Modal.Trigger>
              <Modal.Backdrop>
                <Modal.Container size="md">
                  <Modal.Dialog>
                    <Modal.CloseTrigger />
                    <Modal.Header>
                      <Modal.Heading>Nova Tarefa</Modal.Heading>
                    </Modal.Header>
                    <Modal.Body>
                      <Input 
                        variant="secondary"
                        placeholder="Escreva uma nova tarefa..."
                        value={taskInput}
                        onChange={(e) => setTaskInput(e.target.value)}
                        className="font-medium flex w-full"
                        autoFocus
                      />
                    </Modal.Body>
                    <Modal.Footer>
                      <Button 
                        className="w-full " 
                        variant="primary"
                        onPress={() => addTodo()}
                        slot="close" >
                        Adicionar Tarefa
                      </Button>
                    </Modal.Footer>
                  </Modal.Dialog>
                </Modal.Container>
              </Modal.Backdrop>
            </Modal>
          </form>

          {/* Estatísticas */}
          <div className="flex flex-col gap-4 justify-center items-center w-full">
            <div className="flex items-center justify-center gap-2  w-full">
              <Icon icon="pixelarticons:chart" width="24" className="text-default-400" />
              {!isCollapsed && (
                <p className="text-tiny uppercase text-default-400 font-bold">
                  Estatísticas
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-2 w-full">
              <Card className="p-3 border-none shadow-none bg-primary/10 flex flex-row items-center justify-between">
                <div className="flex items-center gap-2 text-primary">
                  <Icon icon="pixelarticons:hash" width="20" />
                  {!isCollapsed && <span className="text-xs font-bold uppercase">Total</span>}
                </div>
                {!isCollapsed && <span className="font-black text-lg">{todos.length}</span>}
              </Card>

              <Card className="p-3 border-none shadow-none bg-warning/10 flex flex-row items-center justify-between">
                <div className="flex items-center gap-2 text-warning">
                  <Icon icon="pixelarticons:clock" width="20" />
                  {!isCollapsed && <span className="text-xs font-bold uppercase">Pendentes</span>}
                </div>
                {!isCollapsed && <span className="font-black text-lg">{todos.filter(t => !t.is_completed).length}</span>}
              </Card>

              <Card className="p-3 border-none shadow-none bg-success/10 flex flex-row items-center justify-between">
                <div className="flex items-center gap-2 text-success">
                  <Icon icon="pixelarticons:check" width="20" />
                  {!isCollapsed && <span className="text-xs font-bold uppercase">Feitas</span>}
                </div>
                {!isCollapsed && <span className="font-black text-lg">{todos.filter(t => t.is_completed).length}</span>}
              </Card>
            </div>
          </div>
        </div>

        <Button 
          variant="danger-soft" 
          className="font-bold"
          onPress={() => supabase.auth.signOut().then(() => router.push("/"))}>
          <Icon icon="pixelarticons:logout" width="24" />
          {!isCollapsed && "Sair do Sistema"}
        </Button>
      </aside>

      {/* ÁREA PRINCIPAL */}
      <main className="flex-1 flex flex-col p-4 relative">
        <div className="max-w-2xl mx-auto w-full flex flex-col h-full">
          <div className="flex-1 overflow-y-auto pr-2 mb-4 ">
            <div className="space-y-4">
              {paginatedTodos.map((todo) => (
                <Card key={todo.id} className="p-4 flex flex-row items-center justify-between border-divider border hover:border-primary/50 transition-all shadow-none shrink-0">
                  <div className="flex items-center gap-4">
                    <Checkbox variant="secondary" isSelected={todo.is_completed} onChange={() => toggleTodo(todo.id, todo.is_completed)}>
                      <Checkbox.Control>
                        <Checkbox.Indicator />
                      </Checkbox.Control>
                    </Checkbox>
                    <span className={`transition-all ${todo.is_completed ? "line-through text-default-400" : "font-medium text-default-700"}`}>
                      {todo.task}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button  isIconOnly  size="sm" variant="secondary"  onPress={() => editTodo(todo.id)}>
                      <Icon icon="pixelarticons:pen-square" width="18" />
                    </Button>
                    <Button isIconOnly size="sm" variant="danger-soft" onPress={() => deleteTodo(todo.id)}>
                      <Icon icon="pixelarticons:trash" width="18" />
                    </Button>
                  </div>
                </Card>
              ))}
              
              {todos.length === 0 && (
                <div className="flex flex-col items-center justify-center h-40 text-default-400">
                  <Icon icon="pixelarticons:notes" width="48" />
                  <p className="mt-2 italic">Nenhuma tarefa encontrada.</p>
                </div>
              )}
            </div>
          </div>

          {/* Paginação Centralizada no Rodapé */}
          <div className="mt-auto flex justify-center py-2 border-t border-divider/50">
            <Pagination className="justify-center">
              <Pagination.Content>
                <Pagination.Item>
                  <Pagination.Previous isDisabled={page === 1} onPress={() => setPage((p) => p - 1)}>
                    <Pagination.PreviousIcon />
                    <span>Anterior</span>
                  </Pagination.Previous>
                </Pagination.Item>
                {Array.from({length: totalPages}, (_, i) => i + 1).map((p) => (
                  <Pagination.Item key={p}>
                    <Pagination.Link isActive={p === page} onPress={() => setPage(p)}>
                      {p}
                    </Pagination.Link>
                  </Pagination.Item>
                ))}
                <Pagination.Item>
                  <Pagination.Next isDisabled={page === totalPages} onPress={() => setPage((p) => p + 1)}>
                    <span>Próximo</span>
                    <Pagination.NextIcon />
                  </Pagination.Next>
                </Pagination.Item>
              </Pagination.Content>
            </Pagination>
          </div>
        </div>
      </main>
    </div>
  );
}