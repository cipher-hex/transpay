# Trans-Pay: Cross-Chain Payment & Bridging Platform

## 🚩 Problem Statement

The current Web3 landscape is heavily fragmented. Users hold assets across multiple blockchains (Ethereum, Arbitrum, Polygon, Base, BNB Chain, etc.), making simple tasks like payments and transfers cumbersome.

- **Fragmentation**: Users have to manually switch networks and bridge funds to pay a merchant or use a dApp on a different chain.
- **Complex UX**: The process often involves multiple steps—checking balances, finding a bridge, approving tokens, waiting for finality, and then making the actual transaction.
- **Gas Fee Management**: Users need native gas tokens on every chain they interact with, leading to "dust" balances and stuck funds.

## 💡 Our Solution

**Trans-Pay** leverages the power of **Avail Nexus** to abstract away the complexity of cross-chain interactions. We provide a unified interface where users can view their total net worth and execute transactions without worrying about the underlying chain mechanics.

By using **Intent-Based Transactions**, Trans-Pay allows users to express _what_ they want to do (e.g., "Pay 100 USDC to Alice on Base"), and the system handles _how_ it happens (bridging, swapping, and transferring) in the background.

## Hackathon Submission

This project was built for the **Arbitrum Open House Buildthon 2026**, showcasing how Nexus intents can power merchant-friendly cross-chain payments on Arbitrum.

## Key Features

### 1. 💰 Unified Balance

- Gives a **single, consolidated view** of stablecoin balances across every supported chain.
- Removes the need to **switch networks** just to check funds on Polygon, Arbitrum, Base, etc.
- Highlights **spend-ready liquidity** so users instantly know what they can deploy for transfers or payment requests.

### 2. 💸 Cross-Chain Payment Requests

- **Merchants** can create on-chain payment requests (Invoices) specifying the amount and token they want to receive.
- **Payers** can fulfill these requests using funds from **any** supported source chain.
- The system automatically handles the bridging and transfer, ensuring the merchant receives the exact amount on their preferred chain.
- **Smart Contract Support**: Payment Request contracts are deployed on **Arbitrum One**.

### 3. 🌉 Smart Bridging

Seamlessly move assets between chains. Our intuitive bridge interface calculates the best route, handles allowances, and provides real-time progress tracking of your transaction across networks.

### 4. 🔄 Gasless Ashvah Swap

- Built on **Ashvah**, our swap flow executes cross-chain swaps across **5+ networks** without requiring native gas on the source chain.
- The Nexus intent layer covers gas costs, so users can trade directly from any supported chain and asset.
- Perfect for payers who need to convert tokens before fulfilling a payment request on Arbitrum.

## 🛠️ Technical Architecture

### Frontend

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, [shadcn/ui](https://ui.shadcn.com/)
- **State Management**: Zustand, React Query
- **Icons**: Lucide React

### Web3 Integration

- **Third-Party Solver**: `@avail-project/nexus-core` (Avail Nexus intent solver powering liquidity fulfillment)
- **Hooks**: Wagmi v2
- **Client**: Viem
- **Wallet Connection**: ConnectKit / WalletConnect

### Smart Contracts

- **Language**: Solidity (v0.8.20)
- **Framework**: Hardhat
- **Security**: OpenZeppelin (Ownable, ReentrancyGuard)
- **Deployments**:
  - **Arbitrum One Mainnet**: `0x7B5b425994FBcd9F464347bb02361Ab6edb4B7a1`

## ⛓️ Supported Chains

Trans-Pay supports operations across major EVM-compatible networks:

- Ethereum Mainnet (1)
- Optimism (10)
- Polygon (137)
- Arbitrum One (42161)
- Avalanche C-Chain (43114)
- Base (8453)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/trans-pay.git
   cd trans-pay
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Configure Environment Variables**
   Create a `.env.local` file in the root directory:

   ```env
   # Get this from https://cloud.walletconnect.com/
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here

   # Optional: Toggle testnet mode (default: false)
   NEXT_PUBLIC_ENABLE_TESTNET=false
   ```

4. **Run the Development Server**
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser.

### Smart Contract Deployment (Optional)

If you want to deploy your own version of the PaymentRequest contract:

1. Navigate to the backend folder:

   ```bash
   cd @back-end
   ```

2. Setup contract environment:
   Create `.env` in `@back-end`:

   ```env
   PRIVATE_KEY=your_wallet_private_key
   POLYGONSCAN_API_KEY=your_polygonscan_api_key
   ARBISCAN_API_KEY=your_arbiscan_api_key
   ```

3. Deploy:

   ```bash
   # Deploy to Polygon
   npx hardhat run scripts/deploy.ts --network polygon

   # Deploy to Arbitrum One
   npx hardhat run scripts/deploy.ts --network arbitrum
   ```

## 📱 User Flow

1. **Connect Wallet**: Use any supported wallet (MetaMask, Rainbow, etc.).
2. **View Balance**: Check unified liquidity to know what can be spent.
3. **Create Payment Request (Merchant)**:
   - Open the **Payment Request** tab.
   - Specify destination blockchain, settlement token, and token amount.
   - Generate a **unique transaction ID** and share it with the payer.
4. **Load Request (Payer)**:
   - Connect wallet, paste the shared transaction ID.
   - The platform loads full payment details via the third-party solver.
5. **Fulfil in One Click**:
   - Hit **“Fulfil Payment Request”**.
   - The intent solver sources liquidity, performs bridging/swapping, and delivers funds to the merchant on the destination chain without manual steps.

## 📄 License

This project is licensed under the MIT License.
