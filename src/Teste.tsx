import styled from 'styled-components';

type BotaoProps = {
  principal: boolean;
  fontSize?: string;
}

const Botao = styled.button<BotaoProps>`
background-color:${props => (props.principal ? 'green' : 'blue')};
padding:15px 20px;
text-align:center;
color:white;
border-radius:15px;
border:none;
cursor:point;
margin-right:10px;
font-size:${props => (props.fontSize || '16px')}
`

const BotaoPeringo = styled(Botao)`
background-color:red;
color: #fff;
`

function Teste() {
  return (
    <div>
      <Botao  principal>Clique aqui</Botao>
       <Botao fontSize="14px" principal={false}>Clique aqui</Botao>
       <BotaoPeringo as="a" principal>Não Clique aqui</BotaoPeringo>
    </div>
  )
}

export default Teste;
