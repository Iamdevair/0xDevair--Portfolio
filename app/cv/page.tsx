'use client'

import { useState } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'

type Track = 'smart-contracts' | 'agentic-finance'

export default function CVPage() {
  const [track, setTrack] = useState<Track>('smart-contracts')

  return (
    <>
      <Nav />
      <main className="py-10 sm:py-14">
        <div className="spec-container max-w-4xl">
          {/* Controls bar — hidden when printing */}
          <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-rule">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setTrack('smart-contracts')}
                className={
                  track === 'smart-contracts'
                    ? 'btn-copper !py-1.5 !px-3.5 !text-xs'
                    : 'btn-outline !py-1.5 !px-3.5 !text-xs'
                }
              >
                Smart Contract &amp; DeFi CV
              </button>
              <button
                type="button"
                onClick={() => setTrack('agentic-finance')}
                className={
                  track === 'agentic-finance'
                    ? 'btn-copper !py-1.5 !px-3.5 !text-xs'
                    : 'btn-outline !py-1.5 !px-3.5 !text-xs'
                }
              >
                Agentic Finance &amp; Security CV
              </button>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/" className="btn-outline !py-1.5 !px-3.5 !text-xs">
                Back to Portfolio
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-copper !py-1.5 !px-3.5 !text-xs"
              >
                Print / Save PDF
              </button>
            </div>
          </div>

          {/* ATS-clean Resume Sheet */}
          <article className="print-sheet spec-panel p-7 sm:p-10 space-y-6">
            <header className="border-b border-rule pb-5">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary">
                EMMANUEL OKECHI (DEVAIR)
              </h1>
              <p className="text-base font-medium text-copper mt-1">
                {track === 'smart-contracts'
                  ? 'Smart Contract & DeFi Protocol Developer'
                  : 'Smart Contract, AI Agent Infrastructure & Security Tooling Engineer'}
              </p>
              <p className="font-mono text-xs text-ink-secondary mt-2 leading-relaxed">
                Nigeria (Open to Global Remote) · okechiemmanuel23@gmail.com ·{' '}
                <a href="https://github.com/Iamdevair" className="underline">
                  github.com/Iamdevair
                </a>{' '}
                ·{' '}
                <a href="https://x.com/Iamdevair" className="underline">
                  x.com/Iamdevair
                </a>{' '}
                ·{' '}
                <a href="https://iamdevair.medium.com" className="underline">
                  iamdevair.medium.com
                </a>{' '}
                ·{' '}
                <a href="https://dune.com/devair_md" className="underline">
                  dune.com/devair_md
                </a>
              </p>
            </header>

            <section>
              <h2 className="text-sm font-semibold text-ink-primary border-b border-ruleSubtle pb-1.5 mb-2.5">
                Professional Summary
              </h2>
              {track === 'smart-contracts' ? (
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Solidity and DeFi smart contract developer specializing in modular protocol
                  architecture, Uniswap v4 hooks, and security-first Foundry testing. Graduate of the{' '}
                  <strong className="text-ink-primary">Uniswap Hook Incubator (UHI11)</strong> and{' '}
                  <strong className="text-ink-primary">Web3Bridge Cohort XIV</strong>, with confirmed
                  bug bounty findings on <strong className="text-ink-primary">Lendvest</strong> (1
                  unique Low + 7 independently discovered valid duplicates) and open-source audit
                  tooling (<strong className="text-ink-primary">DeTest</strong>,{' '}
                  <strong className="text-ink-primary">PrePosv</strong> — 18 combined GitHub stars,
                  endorsed by auditor Pashov). Experienced shipping end-to-end EVM applications
                  across Uniswap v4, Celo mainnet, Polygon, and ERC-2535 Diamond systems.
                </p>
              ) : (
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Protocol and AI-systems engineer building at the intersection of DeFi smart
                  contracts, autonomous agent execution, and AI-assisted security tooling. Built
                  policy-gated multi-agent Web3 systems (<strong className="text-ink-primary">MiliGents</strong>,{' '}
                  <strong className="text-ink-primary">ERC-8004</strong> service indexing,{' '}
                  <strong className="text-ink-primary">x402</strong> agentic payment rails), a{' '}
                  <strong className="text-ink-primary">16-star MCP forecasting server</strong>{' '}
                  (timesfm3-mcp), and <strong className="text-ink-primary">Pashov-endorsed Foundry audit tools</strong>{' '}
                  (DeTest, PrePosv, SPECTRA). Graduate of UHI11 and Web3Bridge Cohort XIV, focused on
                  architectures where agents propose and deterministic smart contracts settle.
                </p>
              )}
            </section>

            <section>
              <h2 className="text-sm font-semibold text-ink-primary border-b border-ruleSubtle pb-1.5 mb-2.5">
                Technical Skills
              </h2>
              <div className="space-y-1.5 text-sm text-ink-secondary">
                <p>
                  <strong className="text-ink-primary">Smart Contracts &amp; DeFi:</strong> Solidity,
                  Foundry (Forge, Cast, Fuzz &amp; Invariant Testing), Hardhat, OpenZeppelin, Uniswap
                  v4 Hooks, ERC-2535 Diamond Proxy, ERC-7857, EIP-712 / ECDSA, Merkle Proofs,
                  Multisig &amp; Timelocks
                </p>
                <p>
                  <strong className="text-ink-primary">Agentic AI &amp; Infrastructure:</strong> MCP
                  (Model Context Protocol), x402 Payment Rails, ERC-8004 Agent Identity, CrewAI,
                  Policy-Gated Execution (KeeperHub), 0G Storage, TimesFM-3
                </p>
                <p>
                  <strong className="text-ink-primary">Security &amp; Full-Stack:</strong> Manual
                  Audit Review, Symbolic-Path Threat Analysis, TypeScript, Python, Next.js, React,
                  FastAPI, ethers.js, Web3.py, Dune Analytics, Docker
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-sm font-semibold text-ink-primary border-b border-ruleSubtle pb-1.5 mb-3">
                Selected Engineering &amp; Protocol Builds
              </h2>

              {track === 'smart-contracts' ? (
                <div className="space-y-4 text-sm text-ink-secondary">
                  <div>
                    <div className="flex justify-between gap-2 font-semibold text-ink-primary">
                      <span>CuratorVault (Uniswap v4 Hook) — UHI11 Capstone</span>
                      <span className="font-mono text-xs text-ink-muted">Oct – Dec 2026</span>
                    </div>
                    <p className="mt-1 leading-relaxed">
                      Architected and submitted an actively managed Uniswap v4 hook system for the
                      Atrium Academy / Uniswap Foundation Hookathon, implementing transparent
                      inventory-skew dynamic fees (SkewFee) validated with Foundry tests to
                      compensate LPs for adverse selection.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between gap-2 font-semibold text-ink-primary">
                      <span>ARES Protocol — 7-Contract Treasury Execution System</span>
                      <span className="font-mono text-xs text-ink-muted">Mar 2026</span>
                    </div>
                    <p className="mt-1 leading-relaxed">
                      Designed a 7-contract treasury architecture featuring layered trust boundaries,
                      multisig governance, signature verification, Merkle distribution, and a
                      timelock queue, backed by 21 passing Foundry tests.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between gap-2 font-semibold text-ink-primary">
                      <span>Double-Diamond (ERC-2535) &amp; TrustVault Escrow</span>
                      <span className="font-mono text-xs text-ink-muted">Feb – Apr 2026</span>
                    </div>
                    <p className="mt-1 leading-relaxed">
                      Built a modular ERC-2535 Diamond proxy ecosystem (Cut, Loupe, ERC-20, NFT,
                      Marketplace, Staking, Multisig facets) using AppStorage, and engineered
                      TrustVault milestone escrow with Hardhat + Foundry fuzz and invariant tests.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between gap-2 font-semibold text-ink-primary">
                      <span>Aeco Sentiment Oracle &amp; Call Me Yours (Celo Mainnet / MiniPay)</span>
                      <span className="font-mono text-xs text-ink-muted">Apr – Jun 2026</span>
                    </div>
                    <p className="mt-1 leading-relaxed">
                      Deployed Aeco Sentiment Oracle live on Celo mainnet with automated 2-hour Grok
                      API updates, and shipped Call Me Yours integrating XMTP v3 encrypted messaging
                      with MiniPay wallet payments.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 text-sm text-ink-secondary">
                  <div>
                    <div className="flex justify-between gap-2 font-semibold text-ink-primary">
                      <span>MiliGents — Autonomous Multi-Agent On-Chain System (Founder)</span>
                      <span className="font-mono text-xs text-ink-muted">Apr – Dec 2026</span>
                    </div>
                    <p className="mt-1 leading-relaxed">
                      Built for ETHGlobal Open Agents: 3 Dockerized CrewAI agents coordinating over
                      AXL P2P with 0G storage and ERC-7857 iNFT strategy versioning, settling all
                      writes through a deny-by-default KeeperHub policy contract.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between gap-2 font-semibold text-ink-primary">
                      <span>TimesFM-3 MCP Server (16★) &amp; x402 / ERC-8004 Rails</span>
                      <span className="font-mono text-xs text-ink-muted">Nov 2025 – Dec 2026</span>
                    </div>
                    <p className="mt-1 leading-relaxed">
                      Engineered a 16-star Model Context Protocol server exposing TimesFM-3
                      quantile forecasting to AI agents, alongside an ERC-8004 agent attestation
                      indexer, x402 Solana SDK, and ArcGate HTTP 402 payment gateway.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between gap-2 font-semibold text-ink-primary">
                      <span>DeTest (15★), PrePosv (3★) &amp; SPECTRA — AI Audit Tooling</span>
                      <span className="font-mono text-xs text-ink-muted">Mar – Oct 2026</span>
                    </div>
                    <p className="mt-1 leading-relaxed">
                      Created PrePosv for pre-audit contract classification, DeTest for automated
                      Foundry skill execution (publicly endorsed by auditor Pashov), and SPECTRA for
                      symbolic-path threat reasoning.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between gap-2 font-semibold text-ink-primary">
                      <span>CuratorVault (Uniswap v4 Hook) &amp; ARES Protocol</span>
                      <span className="font-mono text-xs text-ink-muted">Mar – Dec 2026</span>
                    </div>
                    <p className="mt-1 leading-relaxed">
                      Shipped CuratorVault for the UHI11 Hookathon and built the 7-contract ARES
                      treasury execution protocol with 21 passing Foundry tests.
                    </p>
                  </div>
                </div>
              )}
            </section>

            <section>
              <h2 className="text-sm font-semibold text-ink-primary border-b border-ruleSubtle pb-1.5 mb-2.5">
                Security Research &amp; Technical Writing
              </h2>
              <ul className="space-y-1.5 text-sm text-ink-secondary list-disc pl-5">
                <li>
                  <strong className="text-ink-primary">Lendvest Bug Bounty (Apr – May 2026):</strong>{' '}
                  Submitted 8 valid vulnerability reports cross-referenced on HackenProof — 1
                  confirmed unique Low finding (F-14 accounting drift) + 7 independently discovered
                  valid duplicates across RAY/WAD scaling, Aave underflow, liquidation accounting,
                  and Chainlink Functions logic.
                </li>
                <li>
                  <strong className="text-ink-primary">Technical Writing:</strong> Published 26
                  long-form articles on Medium (featured in Block Magnates) covering Balancer V2 LBP
                  math, 50 EVM assembly opcodes, DEX architecture, and ERC-8004 agent networks.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-sm font-semibold text-ink-primary border-b border-ruleSubtle pb-1.5 mb-2.5">
                Education, Incubators &amp; Certifications
              </h2>
              <ul className="space-y-1 text-sm text-ink-secondary list-disc pl-5">
                <li>
                  <strong className="text-ink-primary">University of the People (UoPeople)</strong>{' '}
                  — Degree-Seeking Student (Admitted May 2026)
                </li>
                <li>
                  <strong className="text-ink-primary">Uniswap Hook Incubator (Cohort 11), Atrium Academy</strong>{' '}
                  — Completed Curriculum &amp; Hookathon (Oct – Dec 2026)
                </li>
                <li>
                  <strong className="text-ink-primary">Web3Bridge (Cohort XIV), Lagos, Nigeria</strong>{' '}
                  — Smart Contract Development Alumnus (Graduated May 2026)
                </li>
                <li>
                  <strong className="text-ink-primary">Bootcamps &amp; Certifications:</strong>{' '}
                  Dev3pack Solana Rust Bootcamp (2026); Encode Club Remix AI Bootcamp (Jul 2026);
                  Simplilearn Software Architecture (Mar 2026); AI Hero Workflow (Sep 2026)
                </li>
              </ul>
            </section>
          </article>
        </div>
      </main>
    </>
  )
}
