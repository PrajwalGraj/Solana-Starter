import { Commitment, Connection, Keypair, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js"
import wallet from "../turbin3-wallet.json"
import { getOrCreateAssociatedTokenAccount, transfer } from "@solana/spl-token";

// We're going to import our keypair from the wallet file
const keypair = Keypair.fromSecretKey(new Uint8Array(wallet));

//Create a Solana devnet connection
const commitment: Commitment = "confirmed";
const connection = new Connection("https://api.devnet.solana.com", commitment);

// Mint address
const mint = new PublicKey("BLo7Ju8KQizD6oNULQtz6qir7FL8kwbpM3kLQmAB8PfF");

// Recipient address
const to = new PublicKey("7wnLBEm3ftFJobu1yvv25JvyNVqzs4SEKYAfSbimCDN9");
const token_decimals = 1_000_000n;
(async () => {
    try {
        // Get the token account of the fromWallet address, and if it does not exist, create it
        const ata = await getOrCreateAssociatedTokenAccount(
            connection,
            keypair,
            mint,
            keypair.publicKey
        )
        console.log(`Your ATA is : ${ata.address.toBase58()}`)

        const toATA = await getOrCreateAssociatedTokenAccount(
            connection,
            keypair,
            mint,
            to
        )
        console.log(`TO ATA is : ${toATA.address.toBase58()}`)

        const transfertx = await transfer(
            connection,
            keypair,
            ata.address,
            toATA.address,
            keypair,
            1_00n * token_decimals
        )
        console.log(`Transaction : ${transfertx}`)

        // Get the token account of the toWallet address, and if it does not exist, create it

        // Transfer the new token to the "toTokenAccount" we just created
    } catch(e) {
        console.error(`Oops, something went wrong: ${e}`)
    }
})();