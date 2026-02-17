"use client";

import Image from "next/image";
import Link from "next/link";
import type { NextPage } from "next";
import { useAccount } from "wagmi";
import { BugAntIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Address } from "~~/components/scaffold-eth";

const Home: NextPage = () => {
  const { address: connectedAddress } = useAccount();

  return (
    <>
      <div className="flex items-center flex-col grow pt-10">
        <div className="px-5">
          <h1 className="text-center">
            <span className="block text-2xl mb-2">Welcome to</span>
            <span className="block text-4xl font-bold">Scaffold-ETH 2</span>
            <span className="block text-xl font-bold">(SpeedRunEthereum Challenge: Tokenization extension)</span>
          </h1>
          <div className="flex justify-center items-center space-x-2 flex-col">
            <p className="my-2 font-medium">Connected Address:</p>
            <Address address={connectedAddress} />
          </div>
          <div className="mt-8 px-6 py-4 bg-base-200 rounded-lg border border-base-300 max-w-md mx-auto">
            <p className="text-center text-sm text-base-content/70 mb-2">Challenge completed by</p>
            <a
              href="https://github.com/JHAMILCALI"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-lg font-semibold hover:text-primary transition-colors"
            >
              <img
                src="https://avatars.githubusercontent.com/u/126995128?v=4"
                alt="JHAMILCALI"
                className="w-6 h-6 rounded-full"
              />
              JHAMILCALI
            </a>
          </div>

          <div className="mt-4 flex flex-col gap-3 max-w-md mx-auto">
            <a
              href="https://sepolia.etherscan.io/address/0x50ec485dd06b67c9fcee1d9deff2df7164bdce5f"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-base-200 rounded-lg border border-base-300 hover:border-primary transition-colors text-center text-sm"
            >
              <span className="text-base-content/70">Contract: </span>
              <span className="font-mono text-xs hover:text-primary transition-colors">
                0x50ec...ce5f
              </span>
            </a>
            <a
              href="https://github.com/JHAMILCALI/speedrun-ETH-tokenization"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-base-200 rounded-lg border border-base-300 hover:border-primary transition-colors flex items-center justify-center gap-2 text-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-base-content/70">Project Repository</span>
            </a>
          </div>

          <div className="flex items-center flex-col flex-grow mt-4">
            <div className="px-5 w-[90%]">
              <h1 className="text-center mb-6">
                <span className="block text-4xl font-bold">Challenge: Tokenization</span>
              </h1>
              <div className="flex flex-col items-center justify-center">
                <Image
                  src="/hero.png"
                  width="727"
                  height="231"
                  alt="challenge banner"
                  className="rounded-xl border-4 border-primary"
                />
                <div className="max-w-3xl">
                  <p className="text-center text-lg mt-8">
                    🎫 Create a unique token to learn the basics of 🏗️ Scaffold-ETH 2. You'll use 👷‍♀️
                    <a
                      href="https://hardhat.org/getting-started/"
                      target="_blank"
                      rel="noreferrer"
                      className="underline"
                    >
                      HardHat
                    </a>{" "}
                    to compile and deploy smart contracts. Then, you'll use a template React app full of important
                    Ethereum components and hooks. Finally, you'll deploy an NFT to a public network to share with
                    friends! 🚀
                  </p>
                  <p className="text-center text-lg">
                    🌟 The final deliverable is an app that lets users purchase and transfer NFTs. Deploy your contracts
                    to a testnet then build and upload your app to a public web server. Submit the url on{" "}
                    <a href="https://speedrunethereum.com/" target="_blank" rel="noreferrer" className="underline">
                      SpeedRunEthereum.com
                    </a>{" "}
                    !
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grow bg-base-300 w-full mt-16 px-8 py-12">
          <div className="flex justify-center items-center gap-12 flex-col md:flex-row">
            <div className="flex flex-col bg-base-100 px-10 py-10 text-center items-center max-w-xs rounded-3xl">
              <BugAntIcon className="h-8 w-8 fill-secondary" />
              <p>
                Tinker with your smart contract using the{" "}
                <Link href="/debug" passHref className="link">
                  Debug Contracts
                </Link>{" "}
                tab.
              </p>
            </div>
            <div className="flex flex-col bg-base-100 px-10 py-10 text-center items-center max-w-xs rounded-3xl">
              <MagnifyingGlassIcon className="h-8 w-8 fill-secondary" />
              <p>
                Explore your local transactions with the{" "}
                <Link href="/blockexplorer" passHref className="link">
                  Block Explorer
                </Link>{" "}
                tab.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
