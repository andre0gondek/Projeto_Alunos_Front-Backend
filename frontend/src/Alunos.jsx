import { useEffect, useState } from "react";
function Alunos() {
const [alunos, setAlunos] = useState([]);
useEffect(() => {
fetch("http://localhost:8080/api/alunos")
.then(response => response.json())
.then(data => setAlunos(data));
}, []);
return (
<div>
<h1>Lista de Alunos</h1>
<table border="1">
<thead>
<tr>
<th>Matrícula</th>
<th>Nome</th>
<th>Curso</th>
</tr>
</thead>
<tbody>
{alunos.map(aluno => (
<tr key={aluno.matricula}>
<td>{aluno.matricula}</td>
<td>{aluno.nome}</td>
<td>{aluno.curso}</td>
</tr>
))}
</tbody>
</table>
</div>
);
}
export default Alunos;