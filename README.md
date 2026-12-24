# Jujutsu Kaisen: Cursed Battle (protótipo)

Protótipo 3D de luta para navegador, com Gojo e Sukuna usando os dois modelos GLB enviados.

## Executar

1. Instale Node.js 18 ou superior.
2. Extraia a pasta do projeto.
3. Abra um terminal dentro dela.
4. Execute `npm install`.
5. Execute `npm start`.
6. Abra `http://localhost:3000` no navegador.

É necessário estar conectado à internet para carregar Three.js e fontes via CDN.

## Modos
- **Solo:** escolha Gojo ou Sukuna e lute contra a CPU.
- **Multiplayer local:** dois jogadores no mesmo teclado.
- **Multiplayer online (base experimental):** crie/entre em sala por código. Para jogar pela internet fora da rede local, o servidor Node precisa ser publicado em uma hospedagem acessível aos dois jogadores. O protótipo atual sincroniza posição/vida/energia e retransmite ações; ainda não possui autoridade de servidor, interpolação ou proteção contra trapaças.

## Controles

Jogador 1:
- WASD: mover
- Espaço: pular
- J: ataque básico
- K: ataque forte
- L: técnica especial
- Shift esquerdo: dash
- I: defesa
- U: expansão de domínio

Jogador 2 (modo local):
- Setas: mover
- Numpad 1: ataque básico
- Numpad 2: ataque forte
- Numpad 3: técnica
- Numpad 0: domínio
- Numpad 5: defesa

## Sobre os modelos enviados

Os dois arquivos GLB foram inspecionados: ambos contêm malhas 3D, mas **não possuem armature/skin nem animações embutidas**. Por isso, o protótipo usa os modelos como malhas estáticas e aplica movimentos procedurais simples no objeto raiz (inclinação, deslocamento, flutuação e avanço). Para golpes com animação corporal real, será necessário obter versões rigadas e animações compatíveis ou rigar os modelos no Blender.

Os modelos são escalados automaticamente para uma altura visual semelhante. Os assets permanecem em `public/assets/characters/`.

## Limitações desta primeira versão
- Combate inicial por distância/proximidade, ainda sem hitboxes avançadas por membro.
- Habilidades visuais e dano simplificados.
- Expansões de domínio com efeitos básicos de arena.
- Multiplayer online experimental, recomendado apenas para teste.
- Não é um jogo comercial finalizado.
