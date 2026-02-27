import { useEffect, useState } from "react";
// Componentes do Material UI para tabela
import {
Container,
Typography,
Paper,
Table,
TableHead,
TableRow,
TableCell,
TableBody
} from "@mui/material";
function Alunos() {
// Estado que armazena os dados vindos do backend
const [alunos, setAlunos] = useState([]);
// useEffect executa quando o componente carrega
useEffect(() => {
fetch("http://localhost:8080/api/alunos")
.then(response => response.json())
.then(data => setAlunos(data));
}, []);
return (
<Container>
{/* Título da página */}
<Typography variant="h4" gutterBottom sx={{ marginTop: 4 }}>
Lista de Alunos
</Typography>
{/* Paper cria o efeito de cartão na tabela */}
<Paper elevation={3}>
<Table>
{/* Cabeçalho da tabela */}
<TableHead>
<TableRow>
<TableCell>Matrícula</TableCell>
<TableCell>Nome</TableCell>
<TableCell>Curso</TableCell>
</TableRow>
</TableHead>
{/* Corpo da tabela com dados dinâmicos */}
<TableBody>
{alunos.map((aluno) => (
<TableRow key={aluno.matricula}>
<TableCell>{aluno.matricula}</TableCell>
<TableCell>{aluno.nome}</TableCell>
<TableCell>{aluno.curso}</TableCell>
</TableRow>
))}
</TableBody>
</Table>
</Paper>
</Container>
);

}
export default Alunos;