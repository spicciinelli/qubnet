// Published on chain byte for byte, so any edit here needs a new transaction.
export const QUANTUM_DOGE = String.raw`
      /\                           /\
     /  \                         /  \
    / /\ \_______________________/ /\ \
   / /  \     such superposition /  \ \
  | /                                 \ |
  |/      .---.             .---.      \|
  |      / |0> \           / |1> \      |
  |      \  @  /           \  @  /      |
  |       '---'             '---'       |
  |                .---.                |       wow
   \       ~~~    (#####)    ~~~       /
    \     ~~~      '-+-'      ~~~     /
     \          \___/ \___/          /        very qubit
      '.           |  U  |         .'
        '-.         '---'       .-'
           '-._______________.-'
               Q U A N T U M   D O G E
                     |wow> = |such> + |much>`.slice(1);

// The publication made for this art, on Solana's Edgenet test network.
// Test networks can be reset, which would remove it.
export const QUANTUM_DOGE_PROOF = {
  rpcUrl: "https://edgenet.solana.com",
  signature: "4JoJe8b76Jj9h2T57BnDxD8xVRLYGpQtM1CoYdxmDYWGjMPuRxbYfjgq22yX9LMdE412RGKLwFMuWPrEqpDhwpQD",
} as const;
