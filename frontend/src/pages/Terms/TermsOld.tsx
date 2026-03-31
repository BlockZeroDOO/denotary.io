import React from "react";
import { Link } from "react-router-dom";

import styles from "./Terms.module.sass";

export const TermsOldPage = () => {
  return (
    <div className={styles.container}>
      <h1>Terms and Conditions</h1>
      <p><em>This is the previous version - effective until February 1st, 2025</em></p>

      <h2>General:</h2>
      <p>Thank you for choosing Global Force and Swiss Tech Corp AG, its products and services.</p>
      <p>Global Force and (hereinafter referred to as "the Service", "Service", "we" or "Platform", "STC", "the company" or "us") is a digital asset management service, a trading platform of digital assets, platform for decentralized applications and reliable cross-chain operations. All natural persons or entities that log in to this product count towards users of this product (hereinafter referred to as "you" or "user"). For users' convenience, this Agreement may come in multiple languages. Should conflicts or omissions happen, the English version will prevail.</p>
      <p>We recommend that you read and understand the policies in their entirety before using our product(s) and/or service(s), and important information, including disclaimers, will be displayed in bold. Definitions of keywords from this policy are aligned to those in "Global Force Service Agreement".</p>

      <p>PLEASE NOTE: THE "DISPUTE RESOLUTION" SECTION OF THIS "TERMS AND CONDITIONS" CONTAINS AN ARBITRATION CLAUSE THAT REQUIRES DISPUTES TO BE ARBITRATED ON AN INDIVIDUAL BASIS, AND PROHIBITS CLASS ACTION CLAIMS. IT AFFECTS HOW DISPUTES BETWEEN YOU AND STC ARE RESOLVED. BY ACCEPTING THIS EULA, YOU AGREE TO BE BOUND BY THIS ARBITRATION PROVISION. PLEASE READ IT CAREFULLY.</p>

      <h3>I. Confirmation and acceptance of this agreement</h3>
      <p><b>1.1</b> You understand this Agreement and the relevant agreement applied to Global Force and those decentralized applications (hereinafter referred to as "DApp") self-developed and owned by Global Force (third-party DApps excluded).</p>

      <p><b>1.2</b> You are deemed to have fully read and accepted all of the terms of this agreement by downloading the Global Force software, creating identities, restoring identities (see definition below) or import wallets to Global Force. This agreement shall take effect immediately and be binding upon both parties. If you do not accept the terms of The Agreement, you should stop using Global Force immediately. Please delete all software Global Force if you have downloaded the app.</p>

      <p><b>1.3</b> When accessing or using Global Force, you agree that:</p>
      <p className={styles.indent}>(1) Accept to be binding to the latest version of the Agreement (no changes or modifications);</p>
      <p className={styles.indent}>(2) In jurisdictions applicable to you, you are of a legal age to use Global Force and able to fulfill the legally-binding or financial obligations from using Global Force.</p>
      <p className={styles.indent}>(3) You are not in the category of excluded users (as defined in the Agreement).</p>

      <p><b>1.4</b> The company reserves the right to update the Agreement at any time. The updated Agreement will take effect immediately without further notice once published. If the users do not accept the updated terms of the Agreement, please stop using Global Force. Any use after the update of the Agreement will be deemed as your acceptance of the revised Agreement.</p>

      <p><b>1.5.</b> Applicable Law and Jurisdiction: Canton Zug, Swiss Law Only</p>

      <h3>II. Definitions of services</h3>
      <p><b>2.1</b> Global Force: refers to the blockchain-based digital wallet, including other supporting tools developed to help users access the blockchain system.</p>

      <p><b>2.2</b> Excluded Persons:</p>
      <p className={styles.indent}>(1) Persons other than natural persons who have the legal and conscious capacity to enter into this Agreement;</p>
      <p className={styles.indent}>(2) Users who are prohibited, restricted, unauthorized or ineligible to use the service (as defined herein) in any form or manner (in whole or in part) because of the Agreement, the law, regulatory requirements, or the provisions of the jurisdiction applicable to such User. To avoid confusion, Chinese users also fall in the category of "Excluded Persons";</p>
      <p className={styles.indent}>(3) You further represent that you are not (a) the subject of economic or trade sanctions administered or enforced by any governmental authority or otherwise designated on any list of prohibited or restricted parties or (b) (including but not limited to the following) a citizen, resident, or organization of the Chinese Mainland, Taiwan (province of China), Hong Kong (SAR of China), and Singapore.</p>
      <p className={styles.indent}>(4) The Service is intended for users who are at least 18 years old. You agree that by using the Site and the Service you are at least 18 years of age, or accessing the Service under the supervision of a parent or guardian, and you are legally able to enter into a contract. If you are a parent or legal guardian of a user under the age of 18 (or the age of legal majority), you agree to be fully responsible for the acts or omissions of such user in relation to the Service. Please also see XII.</p>

      <p><b>2.3</b> Identity: refers to the digital identity generated based on your public and private keys.</p>

      <p><b>2.4</b> Create or import wallet: refers to the process of creating or importing wallets with Global Force after you accept the Agreement.</p>

      <p><b>2.5</b> Wallet password: refers to the password you create while setting up Global Force wallet, which is used to encrypt and protect your private key. As a decentralized application, wallet password is not stored on your mobile device or the company's server. Once lost, you will need the private key or the recovery phrase to reset the wallet password. This private key is stored on "your" companies server.</p>

      <p><b>2.6</b> Tool-tip: refers to messages that appear on Global Force interfaces instructing users on the operative process, including relevant procedures and steps.</p>

      <p><b>2.7</b> Specific users: users who are required to cooperate with us and to fulfill their obligations to disclose personal information in accordance with the laws, regulations and policies of Switzerland and other countries.</p>

      <p><b>2.8</b> Developer users: users who access the developer-oriented services like Global Force's open-source code and developer mode specified in the company's notices and relevant open-source protocols.</p>

      <p><b>2.9</b> Private key: is composed of 256 random characters. It is essential for users to own and use digital tokens.</p>

      <p><b>2.10</b> Public key: refers to a key derived from a private key through cryptography. It is used to associate with the blockchain digital wallet address, that is, the public receiving address that the user chooses independently. Each private key can have multiple public keys associated with the user's blockchain address.</p>

      <p><b>2.11</b> Recovery phrase: composed by 12 words generated by a random algorithm. It is in compliance with the blockchain BIP39 standard, and is a simpler representation of private keys, which is easier to backup and store.</p>

      <p><b>2.12</b> Keystore: a file of encrypted private key or recovery phrase. It is only stored on your device and will not be synced to the company's server or public nodes.</p>

      <p><b>2.13</b> Digital tokens: refers to the digital tokens currently supported on Global Force and its wallet, including but not limited to GFL etc.</p>

      <p><b>2.14</b> Personal information: refers to all kinds of information recorded electronically or otherwise that can identify the user's personal identity alone or in combination with other information, including but not limited to the natural person's name, date of birth, identity certificate number, personal biometric information, address, telephone number, bank card number, email address, wallet address, mobile device information, operation records, transaction records, etc., but excluding a user's wallet password, private key, recovery phrase, and Keystore.</p>

      <p><b>2.15</b> Third-party services: refer to all products and services offered by third parties such as third-party DApps, smart contracts, open-source protocols, hardware wallets, web pages, exchanges, etc.</p>

      <h3>III. Global Force service (hereinafter referred to as "the Service")</h3>
      <p><b>3.1</b> Import wallet: You may generate new wallets with Global Force or import compatible wallets produced from relevant blockchain system-based wallet creation tools for digital tokens supported by Global Force.</p>

      <p><b>3.2</b> Transfer/receive fund: You are able to manage digital tokens with the transfer and receiving features on Global Force, i.e. using private keys to sign electronically and to change related blockchain ledgers. Transfer in effect is the process where the payer transfers funds to the recipients with their ENS domains or blockchain addresses. The transfer is the validated record in the distributed ledger of related blockchain systems (rather than transfer of digital tokens on Global Force).</p>

      <p><b>3.3</b> View markets: You are able to view exchange rates of digital tokens provided by third parties on Global Force. Global Force receives information about the exchange rates of the corresponding digital tokens in the gf.price smart contract.</p>

      <p><b>3.4</b> Manage digital tokens: You are able to add, save or remove digital tokens supported by Global Force (except GFL) on the Global Force interface.</p>

      <p><b>3.5</b> Instant exchange: exchange of digital tokens between users can be carried out using the gf.dex smart contract. Global Force Wallet serves as an interface tool to help users interact with the gf.dex smart contract and display the corresponding exchange results.</p>

      <p><b>3.6</b> View DApps: Users can visit and access services provided by the DApp (including our own DApps and third-party DApps) through Global Force.</p>

      <p><b>3.7</b> DApps wallet section. Users can manage wallet-supported DApps available on Global Force.</p>

      <p><b>3.8</b> Transaction records: We will copy all or part of your transaction records through the blockchain system. But the record will be subject to the records of the blockchain system.</p>

      <p><b>3.9</b> Suspension of Service: By decision of most block producers, we can suspend or limit a user's operations on Global Force by adding the user to the blockchain blacklist. Despite the fact that transactions in the blockchain are "irrevocable", by decision of most block producers, in exceptional cases, it is possible to suspend or revoke transactions.</p>

      <p><b>3.10</b> Other services deemed necessary by us.</p>

      <div className={styles.indent}>
        <p>By accepting the services provided by the Company, you are aware and accept that:</p>
        <div className={styles.indent}>
          <p>(1) In order to adhere to the characteristics of decentralization of the blockchain and protect users' digital token, the Company provides decentralized services that are drastically different from financial institutions in the banking industry. Users understand that the Company does not provide the following services:</p>
          <div className={styles.indent}>
            <p>a. store users' wallet passwords (i.e. passwords that a user set when creating an account/importing a wallet), private keys, recovery phrases, or keystores;</p>
            <p>b. recover users' wallet passwords, private keys, recovery phrases, or keystores;</p>
            <p>c. freeze a wallet;</p>
            <p>d. report a lost wallet;</p>
            <p>e. restore a wallet; or</p>
            <p>f. rollback transactions.</p>
          </div>

          <p>(2) You are responsible for keeping a mobile device with your Global Force Wallet app, backing up Global Force Wallet, and backing up your wallet password, recovery phrase, private keys, and Keystores. If you lose your mobile device, delete your Global Force Account or wallet that has not been backed up, have your wallet stolen, or forget your wallet password, private key, recovery phrase or Keystore, we will not be able to restore your wallet or recover your wallet password, private key, recovery phrase or Keystore; We cannot cancel transactions and shall not be liable for any mistake made by the user during transactions (such as entering a wrong transfer address or a wrong swap amount and more).</p>

          <p>(3) Please back up your wallet password if you use the password-free payment feature on Global Force Wallet. If your fingerprint or facial recognition fails multiple times, you will need to enter your wallet password to verify your identity. If you forget your wallet password, you will need to set up a new wallet password by importing your recovery phrase/private key. We do not store your fingerprint, facial recognition and other biometric information, and we shall not be responsible for this.</p>

          <p>(4) Digital token management services provided by Global Force and the Company do not cover all the existing digital tokens. Please do not use any tokens that are not supported by Global Force.</p>

          <p>(5) The DApps integrated to Global Force include indigenous DApps developed by the Company and DApps provided by third-party platforms. For DApps provided by third-party platforms, Global Force only provides search and blockchain browser features for users to access the DApps and does not guarantee the functionality or service quality of any third-party DApps. Users shall assess the risk before accepting services or performing transactions on third-party DApps.</p>

          <p>(6) The instant swap feature provided in Global Force Wallet is essentially a digital token exchange performed by a user on a blockchain system using the gf.dex smart contract built on top of the liquidity pools on the Global Force network. Global Force Wallet provides users with the tools to use this smart contract. The smart contract is available for use by all users on the Global Force network and there is a significant risk of prices changing at any time. Users must evaluate the risk before using services or performing transactions with smart contracts. Users must carefully read and agree to the continuously updated User Agreement regarding smart contracts.</p>

          <p>(7) Users who enter URLs on Global Force to access other websites or third-party DApps that are not integrated in Global Force under the developer mode shall be aware of the potential security risks of the websites and third-party DApps and shall be solely responsible for all risks and consequences.</p>

          <p>(8) Users who are not familiar with blockchain should not use the platform so that they can avoid any misuse of token wallets or any security risks associated with digital tokens. The Company reserves the right to refuse to provide part or all of the services for users who do not have basic knowledge of blockchain.</p>

          <p>(9) Users understand that the Company will suspend or terminate its services in the event of the followings:</p>
          <p className={styles.indent}>a. The platform cannot operate properly due to technical reasons such as maintenance of equipment and blockchain system, upgrade, breakdown, and communication outage;</p>
          <p className={styles.indent}>b. The platform cannot provide services that it deems as highly risky due to force majeure;</p>
          <p className={styles.indent}>c. Changes in applicable laws or policies that have material adverse effects;</p>
          <p className={styles.indent}>d. Other circumstances that cannot be controlled or reasonably foreseen by the platform.</p>

          <p>(10) If the platform changes, suspends or terminates its services, users have the right to export their wallet information within a reasonable time.</p>
        </div>
      </div>

      <h3>IV. Create a wallet</h3>
      <p><b>4.1</b> Users must create a wallet on the platform before using the services of the platform.</p>

      <p><b>4.2</b> This User Agreement will pop up when users create a wallet for the first time. Clicking on "I Agree" means the user or the agency to which the user is entitled to act as the agent agrees to all the provisions of and are bound by this Agreement.</p>

      <p><b>4.3</b> Before or after creating a wallet, the platform reserves the right to refuse to provide the services to users in accordance with the requirements of laws, regulations, rules, orders and other norms of Switzerland, the country or region where the users are located.</p>

      <p><b>4.4</b> You hereby commit the followings:</p>
      <p className={styles.indent}>(1) You create a wallet and use the services of the platform for legitimate purposes, and do not intend to use the platform as a medium violating any laws or regulations;</p>
      <p className={styles.indent}>(2) You guarantee that the digital assets deposited in your Global Force wallet are from legitimate sources;</p>
      <p className={styles.indent}>(3) In addition to this Agreement, you shall also abide by all rules published and updated by the platform from time to time, including but not limited to announcements, process instructions, risk alerts, etc.</p>

      <p><b>4.5</b> In the event of breach of the commitments set forth in Section 4.4 of this Agreement:</p>
      <p className={styles.indent}>(1) The platform reserves the right to suspend or deny users access to part or all of the platform's services. In this case, the platform shall not be liable and the user agrees to bear any direct or indirect expenses or losses incurred thereby;</p>
      <p className={styles.indent}>(2) Users shall be liable for any direct or indirect losses and adverse consequences arising from the breach of their commitments, and the platform reserves the right to hold users accountable.</p>

      <p><b>4.6</b> All users use the services of the platform voluntarily. The platform does not coerce, induce, deceive, or influence users by any unfair means.</p>

      <h3>V. Risk reminders</h3>
      <p><b>5.1</b> You understand and acknowledge that digital tokens may entail substantial risks such as technical instability or being non-cashable due to inadequate laws and regulations in this respect. You also understand that the volatility of digital tokens is much higher than those of other financial assets. You are advised to choose to hold or dispose of any digital tokens in a rational manner based on your financial status and risk appetite. You also understand that Global Force's Markets feature only captures search results on the exchange rates of digital tokens from selected exchanges and does not represent the latest quote or best offer.</p>

      <p><b>5.2</b> If you or your counterparty fails to comply with the operating instructions and rules specified in this Agreement or those described on the website, transaction, and payment pages when using the Global Force Service, the Company does not guarantee successful execution of the transaction and will not be liable for any damages incurred. If the foregoing occurs and the funds are credited beforehand to your or your counterparty's Global Force wallet or a third party's wallet, you understand that operations on blockchain are "irreversible" and that the relevant transaction is "irrevocable", and that you and your counterparty shall bear the consequences.</p>

      <p><b>5.3</b> You understand and acknowledge that swaps and spot transactions are both initiated, executed, and completed on a third-party smart contract. Global Force serves only as an interface tool to help users interact with the third-party smart contract and display the corresponding results of completed transactions.</p>

      <p><b>5.4</b> When accessing third-party services through Global Force, the Company strongly recommends that you carefully read the User Agreement, Privacy Policy, and other relevant documents and information on such third-party services, understand the other party of the transaction and the product, and carefully assess the risks involved before making transactions on such third parties. You understand that the transaction and the contractual relationship established is between you and your counterparty and does not concern the Company. The Company is not liable for any risks, liabilities, losses or expenses arising out of your trading.</p>

      <p><b>5.5</b> When transferring your digital tokens to another wallet address, you shall determine for yourself whether the other party is a person of full civil capacity during the transaction and decide for yourself whether to make a transaction with or transfer money to the other party, etc.</p>

      <p><b>5.6</b> When seeing abnormal information such as "transaction failed" or "block production timeout" during fund transfers, you shall double confirm through the official channels of the blockchain or other blockchain query tools to avoid repeated transfers; otherwise, all losses and expenses incurred shall be borne by you.</p>

      <p><b>5.7</b> You understand that after creating or importing a wallet on Global Force, your Keystore, private key, mnemonics, and other information are stored only on the mobile device you are using rather than on Global Force's or the Company's servers. You may follow the instructions provided by Global Force to change the mobile device by syncing your wallet, etc. Nevertheless, in cases where your mobile device is missing, which incurs losses of digital tokens because you have not saved or backed up your wallet password, private key, mnemonics, Keystore or other information, the Company will not be able to retrieve them for you. In cases where digital tokens are lost due to disclosure of information when you export, save or back up your wallet password, private key, mnemonics, Keystore or other information, or the fact that the device or server used to save or back up the above information is attacked or controlled by a hacker, the Company will not be able to retrieve them for you. Any and all damages arising out of the foregoing shall be borne by you.</p>

      <p><b>5.8</b> We recommend that you securely back up your personal information such as wallet password, private key, mnemonics, and Keystore when creating or importing a wallet. You are advised to avoid the use of screen-shots, emails, Note or similar features on your mobile device, SMS, WeChat, QQ or other electronic methods for backup. Instead, we recommend that you copy the mnemonics, Keystore, and other information on a paper pad, or store these data in a password manager.</p>

      <p><b>5.9</b> We recommend that you use Global Force in a safe network environment and make sure your mobile device is not jail-broken or rooted to avoid potential security risks.</p>

      <p><b>5.10</b> Please stay alert to scams when using Global Force. You are encouraged to inform us at the first sight of any suspicious behavior.</p>

      <h3>VI. Change, suspension, and termination of service</h3>
      <p><b>6.1</b> You understand and agree that the Company may, at its own discretion, temporarily provide or suspend part of its services, or enable new services in the future. When such change happens, your continued use of Global Force means you agree to this Agreement or the terms of this Agreement as amended.</p>

      <p><b>6.2</b> In order to reduce misuse of Global Force or any security risks associated with digital tokens, you are advised to avoid the use of Global Force if you have no basic knowledge of blockchain. The Company reserves the right to refuse to provide part or all of its services for users who do not have basic knowledge of blockchain.</p>

      <p><b>6.3</b> You understand that the Company will suspend or terminate the Service in the event of the followings:</p>
      <p className={styles.indent}>(1) Global Force is unable to operate properly due to technical reasons such as maintenance of equipment and blockchain system, upgrade, breakdown, and communication outage;</p>
      <p className={styles.indent}>(2) The Company is unable to provide the Service or it reasonably believes that continuing to provide the Service will give rise to substantial risks due to typhoon, earthquake, tsunami, flood, power outage, wars, terrorist attacks, viruses, Trojans, hacking, system instability or government actions, etc.;</p>
      <p className={styles.indent}>(3) Changes in applicable laws or policies that have material adverse effects;</p>
      <p className={styles.indent}>(4) Other circumstances that cannot be controlled or reasonably foreseen by the Company.</p>

      <p><b>6.4</b> The Company may unilaterally suspend or terminate the usage of part or all of Global Force's functions by the User in the event that the User:</p>
      <p className={styles.indent}>(1) Steals someone else's wallet information or mobile device;</p>
      <p className={styles.indent}>(2) Fills out false personal information in Global Force;</p>
      <p className={styles.indent}>(3) Declines Global Force's forced update;</p>
      <p className={styles.indent}>(4) Uses Global Force open source code in a way that violates third-party open source agreements or the Company's rules;</p>
      <p className={styles.indent}>(5) Uses Global Force for illegal or criminal purposes;</p>
      <p className={styles.indent}>(6) Interferes with other users' normal use of Global Force;</p>
      <p className={styles.indent}>(7) Falsely claims to be a member of the Company's staff or executives;</p>
      <p className={styles.indent}>(8) Attacks, invades, alters or in any other way threatens the normal operation of the Company's computer systems;</p>
      <p className={styles.indent}>(9) Uses Global Force for spam advertising;</p>
      <p className={styles.indent}>(10) Spreads rumors that tarnish the goodwill of the Company and Global Force;</p>
      <p className={styles.indent}>(11) Engages in other illegal activities or conducts that violate the Agreement, or circumstances where the Company deems necessary to suspend certain functions.</p>
      <p className={styles.indent}>(12) Systematically retrieve data or other content from the Service to create or compile, directly or indirectly, a collection, compilation, database, or directory without written permission from us.</p>
      <p className={styles.indent}>(13) Make any unauthorized use of the Service, including collecting usernames and/or email addresses of users by electronic or other means for the purpose of sending unsolicited email, or creating user accounts (wallets) by automated means or under false pretenses.</p>
      <p className={styles.indent}>(14) Engage in unauthorized framing of or linking to the Site.</p>
      <p className={styles.indent}>(15) Trick, defraud, or mislead us and other users, especially in any attempt to learn sensitive account information such as user passwords.</p>
      <p className={styles.indent}>(16) Interfere with, disrupt, or create an undue burden on the Site or the networks or services connected to the Site.</p>
      <p className={styles.indent}>(17) Use any information obtained from the Site in order to harass, abuse, or harm another person.</p>
      <p className={styles.indent}>(18) Harass, annoy, intimidate, or threaten any of our employees or agents engaged in providing any portion of the Service to you.</p>
      <p className={styles.indent}>(19) Delete the copyright or other proprietary rights notice from any content.</p>
      <p className={styles.indent}>(20) Disparage, tarnish, distribute hate speech/explicit content or otherwise harm, in our opinion, us, the Service and/or other users of the Service.</p>
      <p className={styles.indent}>(21) Copy, reproduce, distribute, publicly perform or publicly display all or portions of our Service, except as expressly permitted by us or our licensors.</p>
      <p className={styles.indent}>(22) Modify our Service, remove any proprietary rights notices or markings, or otherwise create any derivative works based upon our Service.</p>
      <p className={styles.indent}>(23) Infringe any patent, trademark, trade secret, copyright or other intellectual or proprietary right of the Company, the Company´s partner or any third party.</p>

      <p><b>6.5</b> You have the right to export personal information such as your wallet within a reasonable time if the Company changes, suspends or terminates the Service.</p>

      <h3>VII. Trademarks</h3>
      <p>"Global Force" and our logos, our product or service names, our slogans and the look and feel of the Service are trademarks of STC and may be used, copied and imitated in whole, without our prior written permission, as long they will not be falsified and/or used for the purpose of defaming the company or third parties. The permission ends automatically permanently with the above described misuse. All other trademarks, registered trademarks, product names and company names or logos mentioned on the Service are the property of their respective owners. Reference to any products, services, processes or other information by trade name, trademark, manufacturer, supplier or otherwise does not constitute or imply endorsement, sponsorship or recommendation by us.</p>

      <h3>VIII. Dispute Resolution</h3>
      <p><b>8.1</b> Please read the following section carefully because it requires you to arbitrate certain disputes and claims with STC and limits the manner in which you can seek relief from us, unless you opt out of arbitration by following the instructions set forth below. No class or representative actions or arbitrations are allowed under this arbitration provision. In addition, arbitration precludes you from suing in court or having a jury trial.</p>
      <div className={styles.indent}>
        <p>(a) No Representative Actions. You and STC agree that any dispute arising out of or related to this agreement or the Service is personal to you and STC and that any dispute will be resolved solely through individual action. All claims or disputes of any kind arising out of or in connection with this Agreement shall be brought individually by the concerned party only.Any collective, representative, or joint action (including any class action, group litigation, or proceedings by associations or third parties on behalf of others) is excluded to the extent permitted under Swiss law. Each party shall pursue its claims independently, and no joinder of parties or consolidation of claims under Articles 70 et seq. of the Swiss Civil Procedure Code (ZPO) shall apply, except where mandatory law requires otherwise.</p>

        <p>(b) Arbitration of Disputes. You and the company waive your rights to a jury trial and to have any other dispute arising out of or related to this Agreement and the Service, including claims related to privacy and data security, (collectively, "Disputes") resolved in court. Instead, for any Dispute that you have against the company you agree to first contact STC and attempt to resolve the claim informally by sending a written notice of your claim ("Notice") to STC by email at cmo@swisstechcapital.com or by certified mail addressed to Bann 7, 6312 Steinhausen, Switzerland. The Notice must (a) include your name, residence address, email address, and telephone number; (b) describe the nature and basis of the Dispute; and (c) set forth the specific relief sought. Our notice to you will be similar in form to that described above. If you and the company cannot reach an agreement to resolve the Dispute within thirty (30) days after such Notice is received, then either party may submit the Dispute to binding arbitration administered by ASA (<a href="https://www.swissarbitration.org/swiss-arbitration/" target="_blank" rel="noopener">https://www.swissarbitration.org/swiss-arbitration/</a>) or, under the limited circumstances set forth above, in court. All Disputes submitted to ASA will be resolved through confidential, binding arbitration before one arbitrator. Arbitration proceedings will be held in Zug, Switzerland. You and the company agree that Disputes will be held in accordance with the ASA Arbitration Rules and Procedures. The most recent version of the ASA Arbitration Rules are available on the ASA´s website and are hereby incorporated by reference. You either acknowledge and agree that you have read and understand the ASA Arbitration Rules or waive your opportunity to read the ASA Arbitration Rules and waive any claim that the ASA Arbitration Rules are unfair or should not apply for any reason.</p>

        <p>(c) You and the company that these Terms affect interstate commerce and that the enforceability of this Section will be substantively and procedurally governed by the Federal Arbitration Act, 9 U.S.C. § 1, et seq. (the "FAA"), to the maximum extent permitted by applicable law. As limited by the FAA, these Terms and the ASA Arbitration Rules, the arbitrator will have exclusive authority to make all procedural and substantive decisions regarding any Dispute and to grant any remedy that would otherwise be available in court, including the power to determine the question of arbitrability. The arbitrator may conduct only an individual arbitration and may not consolidate more than one individual's claims, preside over any type of class or representative proceeding or preside over any proceeding involving more than one individual. For Swiss Users and Swiss Companies Swiss law according Article 1ff IPRG and ZPO is primary applicable.</p>

        <p>(d) The arbitration will allow for the discovery or exchange of non-privileged information relevant to the Dispute. The arbitrator, the company, and you will maintain the confidentiality of any arbitration proceedings, judgments and awards, including information gathered, prepared and presented for purposes of the arbitration or related to the Dispute(s) therein. The arbitrator will have the authority to make appropriate rulings to safeguard confidentiality, unless the law provides to the contrary. The duty of confidentiality does not apply to the extent that disclosure is necessary to prepare for or conduct the arbitration hearing on the merits, in connection with a court application for a preliminary remedy or in connection with a judicial challenge to an arbitration award or its enforcement, or to the extent that disclosure is otherwise required by law or judicial decision.</p>

        <p>(e) Depending on the outcome of the hearing before the arbitration court, the costs are finally imposed on the unsuccessful party and are to be reimbursed to the successful party. You and STC agree that the Kanton of Zug shall have exclusive jurisdiction over any appeals and the enforcement of an arbitration award.</p>

        <p>(f) Any Dispute must be filed within one year after the relevant claim arose; otherwise, the Dispute is permanently barred, which means that you and the company will not have the right to assert the claim.</p>

        <p>(g) You have the right to opt out of binding arbitration within 30 days of the date you first accepted the terms of this Section by mailing an opt-out notice to STC at Bann 7, 6312 Steinhausen, Switzerland. In order to be effective, the opt-out notice must include your full name and address and clearly indicate your intent to opt out of binding arbitration. By opting out of binding arbitration, you are agreeing to resolve Disputes in accordance with the governing law and venue terms of this Agreement.</p>

        <p>(h) If any portion of this Section is found to be unenforceable or unlawful for any reason, (a) the unenforceable or unlawful provision shall be severed from these Terms; (b) severance of the unenforceable or unlawful provision shall have no impact whatsoever on the remainder of this Section or the parties' ability to compel arbitration of any remaining claims on an individual basis pursuant to this Section; and (c) to the extent that any claims must therefore proceed on a class, collective, consolidated, or representative basis, such claims must be litigated in a civil court of competent jurisdiction and not in arbitration, and the parties agree that litigation of those claims shall be stayed pending the outcome of any individual claims in arbitration. Further, if any part of this Section is found to prohibit an individual claim seeking public injunctive relief, that provision will have no effect to the extent such relief is allowed to be sought out of arbitration, and the remainder of this Section will be enforceable.</p>

        <p>(i) In case your are opting (g) out of the Arbitration according to The place of jurisdiction is bindingly and irrevocably agreed to be the Canton of Zug, Switzerland. Swiss law shall apply exclusively.</p>
      </div>

      <h3>IX. Protection of minors</h3>
      <p>We make the following special agreements to protect minors under the age of 18:</p>
      <p className={styles.indent}>12.1 Minors shall use our services under the guidance of their parents or legal guardians.</p>
      <p className={styles.indent}>12.2 We suggest that parents or legal guardians should provide minors with guidance on the use of Global Force after reading through this Policy, Global Force Service Agreement as well as other rules concerned.</p>
      <p className={styles.indent}>12.3 Global Force shall protect the confidentiality and security of the personal information of minors in compliance with relevant national laws and regulations.</p>

      <p>Global Force and Swiss Tech Corp AG respects and protects the privacy of our users (hereinafter referred to as "you" or "the User") and will collect and use your personal information generated when using Global Force in accordance with the Privacy Policy.</p>

      <h3>X. Disclaimer</h3>

      <p>DISCLAIMER AND LIMITATION OF LIABILITY</p>

      <p><b>10.1</b> The Company is liable only for the obligations set forth in this Agreement.</p>

      <p><b>10.2</b> You understand and agree that to the extent permitted by law, the Company can only provide the Service based on our existing technology and conditions. The Company is not liable for the failure of Global Force to provide services and loss of assets due to any of the following reasons:</p>
      <p className={styles.indent}>(1) The system is down for maintenance or upgrades;</p>
      <p className={styles.indent}>(2) Force majeure events such as typhoons, earthquakes, floods, lightning or terrorist attacks;</p>
      <p className={styles.indent}>(3) Hardware and software of your mobile device, communication lines, or power lines fail;</p>
      <p className={styles.indent}>(4) You take improper action or use the Company's services without a license or authorization;</p>
      <p className={styles.indent}>(5) Viruses, Trojans, malicious program attacks, network congestion, system instability, system or device failure, communication failure, power failure, banking issues, government actions, etc.;</p>
      <p className={styles.indent}>(6) Any other reason that is not caused by the Company.</p>

      <p><b>10.3</b> The company is not liable for any of the following cases:</p>
      <p className={styles.indent}>(1) Loss of digital tokens due to you losing mobile device, deleting Global Force or the wallet that has not been backed up, or forgetting the wallet password, private key, mnemonic or Keystore that has not been backed up;</p>
      <p className={styles.indent}>(2) Loss of digital tokens due to your own disclosure of your wallet password, private key, mnemonic or Keystore, or borrowing, transferring or authorizing others to use your mobile device or GlobalForce, or failure to download the GlobalForce application from our official channels, or using the application in any other insecure manner;</p>
      <p className={styles.indent}>(3) Loss of digital tokens due to your misoperation (including but not limited to entering a wrong transfer address and choosing a wrong transfer node server);</p>
      <p className={styles.indent}>(4) Loss of digital tokens due to your misoperation caused by your lack of understanding of blockchain technology;</p>
      <p className={styles.indent}>(5) Deviation in the copy of user transaction records of the Company on the blockchain caused by system lag, instability of the blockchain system, and other reasons;</p>

      <p><b>10.4</b> A user shall bear the risks and consequences caused by or related to the following circumstances:</p>
      <p className={styles.indent}>(1) The user uses third-party services to handle transactions;</p>
      <p className={styles.indent}>(2) The user uses the developer mode;</p>
      <p className={styles.indent}>(3) Such risks and consequences shall be borne by the user, the counterparty and the smart contract issuer concerned when the user uses Instant Swap and Swap services.</p>

      <p><b>10.5</b> You understand that Global Force is only used as a tool for digital token management. The Company has no control over the quality, security or legality of third-party services, the authenticity or accuracy of the information, and the ability of the counterparty to fulfill its obligations under the agreement with you. Your use of third-party services is at your own discretion. You understand that the transaction and the binding contractual relationship are only established between you and your counterparty and are irrelevant to the Company. The Company reminds you that you should carefully judge the authenticity, legality and validity of the relevant information provided by the third party before using their services. In addition, all risks arising from your trading activities with any third party shall be borne by you.</p>

      <p><b>10.6</b> You acknowledge that the Company may provide services for or be affiliated with or otherwise interested in both you and your counterparties. You agree to waive any actual or potential conflict of interest that may exist with respect to such conduct by us. You may not use this to claim that the Company is legally defective in the provision of services; nor does it increase the liability and duty of care of the Company.</p>

      <p><b>10.7</b> The Company does not provide the following forms of guarantee:</p>
      <p className={styles.indent}>(1) The services provided by the Company will meet all your needs;</p>
      <p className={styles.indent}>(2) Any technology, product, service, information or other content you obtain through the Company's services will meet your expectations;</p>
      <p className={styles.indent}>(3) The timeliness, accuracy, completeness and reliability of information captured by the Company from third-party exchanges, such as digital token market trading information, are guaranteed;</p>
      <p className={styles.indent}>(4) Your counterparties involved in transactions on GlobalForce will fulfill their obligations under the transaction agreement with you.</p>

      <p><b>10.8</b> You understand that Global Force is only used as a tool for digital token management and transaction information display. The Company does not provide legal, tax or investment advice or other services. You should seek advice from professionals in law, tax, and investment. The Company is not responsible for any investment or data losses you may suffer in the course of using the services of the Company.</p>

      <p><b>10.9</b> You understand that the Company may change the user access standards from time to time to limit the scope and manner of provision of the services provided for particular groups of users as required by applicable laws, regulations, and policies.</p>

      <h3>XI. Protection of intellectual property rights</h3>
      <p><b>11.1</b> The intellectual property rights, including trademarks, patents, copyrights and trade secrets, of all contents on the Platform, including the writings, images, files, information, materials, Platform architecture, Platform screen layout, Platform design, texts and graphics, software compilation, source code and software application, etc., shall be owned by the Platform or other right owners pursuant to the law. Urheberrechte gelten ausschliesslich nach schweizerischem URG.</p>

      <p><b>11.2</b> Without the written consent of the Platform or other rights holders, no one shall use, modify, reproduce, publicly transmit, change, distribute, issue or publicly publish the program or content of the Platform without authorization.</p>

      <p><b>11.3</b> Users shall not download (except for page caching) or modify the Platform or any part thereof without the express written consent of the Platform. Users shall not resell or commercially exploit the Platform or its contents; shall not collect and exploit product catalogs, descriptions and prices; shall not make any derivative use of the Platform or its contents; and shall not download or copy the account Information or use any data mining, robots or similar data collection and extraction tools for other commercial benefit. The systematic access to the Platform's content for the purpose of directly or indirectly creating or editing a corpus, compilation, database or directory (whether by robots, spiders, automatic instruments or manual operations) is strictly prohibited without the Platform's written permission. Further, it is strictly prohibited to use any content or materials on the Platform for any purpose not expressly permitted in these Conditions of Use.</p>

      <p><b>11.4</b> 11.4 The website of the Platform or any part thereof shall not be reproduced, copied, counterfeited, sold, resold, accessed, or otherwise utilized for any commercial purpose without the express written consent of the Platform. Users shall not use any technique to take possession of any trademarks, logos, or other proprietary information (including images, text, web designs, or forms thereof) of the Platform or its affiliates without the Platform's express written consent. Users shall not use the name and trademarks of the Platform or its affiliates in meta tags or in any other "hidden text" without the express written consent of the Platform. Any unauthorized use terminates the permission or license granted by the Platform.</p>

      <p><b>11.5</b> <strong>A user's access to the Platform or use of any services provided by the Platform shall not be deemed as transfer of any intellectual property from the Platform to the user. In case of any breach of such obligation, the user shall be liable for damages and other legal liabilities to the Platform.</strong></p>

      <p><b>11.6</b> <strong>All items relating to the use of the EOSIO MIT Licence are exempt from the restrictions described in 11.1 to 11.5 and in all such items the use, exploitation and further development must be in accordance with the terms of the EOSIO MIT Licence (<a href="https://github.com/EOSIO/eos/blob/master/LICENSE" target="_blank" rel="noopener">https://github.com/EOSIO/eos/blob/master/LICENSE</a>).</strong></p>

      <p><b>11.7</b> <strong>Developers can also use, modify, reproduce, publicly transmit, change, distribute, issue or publicly publish all content provided by the platform which is marked for developing any kind of Dapps running on the platform. This also has to be in accordance with the terms of the EOSIO MIT Licence.</strong></p>

      <h3>XII. Miscellaneous</h3>
      <p><b>12.1</b> You must fully understand and comply with all laws, regulations and rules related to the use of our services in your jurisdiction. If any provision of this Agreement is determined as unenforceable, invalid or illegal by any authority of competent jurisdiction, the validity of the remaining provisions shall not be affected thereby.</p>

      <p><b>12.2</b> If you encounter any problems with the use of personal information in the course of using our services, you can contact us by submitting feedback on Global Force by email sending to&nbsp;
        <a href='mailto:cmo@swisstechcapital.com'>cmo@swisstechcapital.com</a>. You acknowledge and agree to contact the
        Platform for informal resolution before
        raising a dispute or claim, and we will attempt to resolve your dispute internally as soon as possible; the
        parties agree to negotiate in good faith to resolve their dispute (the discussion shall be confidential,
        protected by applicable rules and shall not be used as evidence in any legal proceeding).</p>

      <p><b>12.3</b> You can view the Policy and our other service terms in Global Force. We encourage you to view our
        Service Agreement and Privacy Policy each time you visit Global Force.</p>

      <p><b>12.4</b> Any translation of the Policy is provided solely for the convenience of users and is not intended
        to modify the terms of the Policy. In the event of a conflict between the English and non-English versions of
        the Policy, the English version shall prevail. Global Force reserves the right of final interpretation of this
        Agreement.</p>

      <p><b>12.5</b> These rules shall be effective as of October 24th, 2025.</p>

      <p><b>12.6</b> Any matter not covered herein shall be governed by announcements and relevant rules updated by us.
      </p>

      <p><b>12.7</b> The information provided on the Site is not intended for distribution to or use by any person or
        entity in any jurisdiction or country where such distribution or use would be contrary to law or regulation or
        which would subject us to any registration requirement within such jurisdiction or country. Accordingly, those
        persons who choose to access the Site from other locations do so on their own initiative and are solely
        responsible for compliance with local laws, if and to the extent local laws are applicable.</p>

      <h3>XIII. Contact us</h3>
      <p><b>13.1</b> In order to resolve a complaint regarding the Site or to receive further information regarding use
        of the Service, please contact us at: <a href='mailto:cmo@swisstechcapital.com'>cmo@swisstechcapital.com</a> or
        a sending a letter to Swiss Tech Corp AG, Bann 7, 6312 Steinhausen, Switzerland.
      </p>
      <p><Link to="/terms">Current Terms and Conditions</Link></p>
      <p><Link to="/">Main page</Link></p>
    </div>
  )
}
