# Jujutsu Clash 3D - Etapa 1

Protótipo independente e não oficial inspirado em jogos de luta de anime. Sem modelos, áudio ou artes oficiais incluídos.

## Executar

É necessário navegador com WebGL, internet para carregar Three.js pelo CDN e um servidor HTTP local (não abrir index.html com file://).

Na pasta do projeto:

```bash
python -m http.server 8000
```

Acesse http://localhost:8000 . Alternativamente use a extensão Live Server no VS Code.

## Recursos desta etapa

- Arena 3D, câmera dinâmica, movimentação 360°, salto, combos de três golpes, ataque forte, defesa, esquiva, stun, knockback e detecção de acerto por distância e ângulo.
- Solo contra IA, versus local, treinamento, seleção de 12 nomes/personagens configuráveis e duas variações de arena.
- Energia, vida, temporizador, vitória/derrota, técnicas especiais básicas e expansão de domínio prototipada.
- Modelos substitutos 3D geométricos, animados proceduralmente. Não são representações oficiais.

## Modelos externos

Edite `src/characters/ModelLoader.js`, no objeto `manifest`, por exemplo:

```js
export const manifest = {
  yuji: {
    path: 'assets/characters/yuji/model.glb',
    scale: 1,
    yOffset: 0,
    animations: { idle:'Idle', run:'Run', attack:'Punch', block:'Block', defeat:'Defeat' }
  }
};
```

GLB/GLTF/FBX são aceitos. O arquivo precisa conter clips de animação compatíveis, ou será necessário adicionar animações. Para GLTF com texturas externas, preserve caminhos relativos. A orientação do modelo deve apontar para +Z. Adapte escala e offset conforme o asset. Utilize apenas arquivos com direitos de uso adequados.

## Limitações conhecidas / etapas futuras

- Os 12 personagens compartilham o mesmo conjunto-base de combate; nomes das técnicas foram mapeados, mas seus efeitos individuais ainda não foram implementados.
- A expansão de domínio tem bônus de dano, partículas e câmera, mas ainda não troca o cenário nem possui cinemáticas próprias.
- Animações externas só funcionam quando clips compatíveis são fornecidos; não há biblioteca de animações no ZIP.
- Ainda não há agarrões, contra-ataques dedicados, combos aéreos, efeitos de som ou habilidades completas específicas.
- Esta versão não foi testada em navegador real neste ambiente.

## Estrutura

`src/characters`: lutadores, roster e carregador de modelos
`src/combat`: lógica de golpes e acertos
`src/abilities`: especiais e domínios provisórios
`src/ai`: oponente CPU
`src/camera`: câmera dinâmica
`src/arena`: arena
`src/effects`: partículas simples
`src/ui`: HUD
`assets`: pastas reservadas a recursos externos
