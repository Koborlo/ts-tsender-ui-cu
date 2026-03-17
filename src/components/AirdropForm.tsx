"use client"

import { useState } from "react"
import Input from "@/components/UI/InputField"
import { chainsToTSender, tsenderAbi, erc20Abi } from "@/constants"
import { useAccount, useChainId, useConfig } from "wagmi"
import { readContract } from "@wagmi/core"


export default function AirdropForm() {
  const [tokenaddress, setAddress] = useState("") // ERC-20 token address input
  const [recipients, setRecipients] = useState("") // comma-separated recipient addresses
  const [amount, setAmount] = useState("") // comma-separated amounts (same order as recipients)
  const chainId = useChainId() // current connected chain id
  const config = useConfig() // wagmi config required by core actions
  const tSenderAddress = chainsToTSender[chainId]?.tsender // contract address for this chain
  const account = useAccount() // connected wallet info

  async function getApprovedAmount(tokenAddress: string): Promise<number> {
    if (!tSenderAddress) {
      alert("No tSender address found for the current chain.")
      return 0
    }
    if (!account.address) {
      alert("No wallet connected.")
      return 0 
    }
    // Read token allowance from the chain
    const response = await readContract(config, 
      {
      address: tokenAddress as `0x${string}`,
      abi: erc20Abi,
      functionName: "allowance",
      args: [account.address, tSenderAddress as `0x${string}`],
    }
  )
    return Number(response)
  }

  async function handleSubmit() {
    // 1. if already approved ,move to step 2
    // 1a. if not approved, approve the token for the airdrop contract
    // 2. call the airdrop function in the contract with the recipients and amounts
    // 3. show the transaction status to the user(waiting for confirmation, success, error)
    if (!tokenaddress) {
      alert("Please enter a token address.")
      return
    }
    if (!tSenderAddress) {
      alert("No tSender address found for the current chain.")
      return
    }
    const approvedAmount = await getApprovedAmount(tokenaddress)
    console.log("Approved Amount: ", approvedAmount)
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-gray-50 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-6 text-gray-800 text-center">Airdrop Setup</h2>
      
      <div className="space-y-4">
        <Input
          label="Token Address"
          placeholder="0x..."
          value={tokenaddress}
          onChange={(e) => setAddress(e.target.value)}
        />

        <Input
          label="Recipients"
          placeholder="0x1234...,0x1234...,0x1234..."
          value={recipients}
          large={true}
          onChange={(e) => setRecipients(e.target.value)}
        />
        <Input
          label="Amount"
          placeholder="100,200,300,..."
          value={amount}
          large={true}
          onChange={(e) => setAmount(e.target.value)}
        /> 
        
      </div>
      <div className="text-sm text-gray-500 mt-2">
        Note: Enter recipient addresses and amounts as comma-separated values. Ensure the order of amounts matches the recipients.
      </div>

      <button onClick = { handleSubmit} className="w-full mt-6 bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors">
        Prepare Airdrop
      </button>
    </div> 
  )
}
