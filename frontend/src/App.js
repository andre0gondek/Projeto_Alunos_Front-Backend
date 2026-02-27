import { useState } from "react";
import Login from "./Login";
import Alunos from "./Alunos";
function App() {
// Controla se o usuário está logado
const [logado, setLogado] = useState(false);
// Se não estiver logado → mostra tela de login
if (!logado) {
return <Login onLogin={() => setLogado(true)} />;
}
// Se estiver logado → mostra a lista de alunos
return <Alunos />;
}
export default App;