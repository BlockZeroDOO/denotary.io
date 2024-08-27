import React from "react";

import styles from "./Disclaimer.module.sass";

export const DisclaimerPage = () => {
  return (
    <div className={styles.container}>
      <h1>Disclaimer</h1>
      <h3>DISCLAIMER AND LIMITATION OF LIABILITY</h3>

      <p><b>1.1</b> The Company (Swiss Tech Capital AG, Global Force and associated entities, and their employees) is
        liable only for the obligations according the terms and conditions and user agreements and other legal documents
        the company provides. Please read carefully this document. By using our services and products you agree in the
        following:</p>

      <p><b>1.2</b> You understand and agree that to the extent permitted by law, the Company can only provide the
        Service based on our existing technology and conditions. The Company is not liable for the failure of
        GlobalForce to provide services and loss of assets due to any of the following reasons:</p>
      <p className={styles.indent}>(1) The system is down for maintenance or upgrades;</p>
      <p className={styles.indent}>(2) Force majeure events such as typhoons, earthquakes, floods, lightning or
        terrorist attacks etc.;</p>
      <p className={styles.indent}>(3) Hardware and software of your mobile device, communication lines, or power lines
        fail etc.;</p>
      <p className={styles.indent}>(4) You take improper action or use the Company's services without a license or
        authorization;</p>
      <p className={styles.indent}>(5) Viruses, Trojans, malicious program attacks, network congestion, system
        instability, system or device
        failure, communication failure, power failure, banking issues, government actions, etc.;</p>
      <p className={styles.indent}>(6) Any other reason that is not caused by the Company.</p>

      <p><b>1.3</b> The company is not liable for any of the following cases:</p>
      <p className={styles.indent}>(1) Loss of digital tokens due to you losing mobile device, deleting GlobalForce or
        the wallet that has not been
        backed up, or forgetting the wallet password, private key, mnemonic or Keystore that has not been backed
        up;</p>
      <p className={styles.indent}>(2) Loss of digital tokens due to your own disclosure of your wallet password,
        private key, mnemonic or
        Keystore, or borrowing, transferring or authorizing others to use your mobile device or GlobalForce, or failure
        to download the GlobalForce application from our official channels, or using the application in any other
        insecure manner;</p>
      <p className={styles.indent}>(3) Loss of digital tokens due to your misoperation (including but not limited to
        entering a wrong transfer
        address and choosing a wrong transfer node server);</p>
      <p className={styles.indent}>(4) Loss of digital tokens due to your misoperation caused by your lack of
        understanding of blockchain
        technology;</p>
      <p className={styles.indent}>(5) Deviation in the copy of user transaction records of the Company on the
        blockchain caused by system
        lag, instability of the blockchain system, and other reasons;</p>

      <p><b>1.4</b> A user shall bear the risks and consequences caused by or related to the following circumstances:
      </p>
      <p className={styles.indent}>(1) The user uses third-party services to handle transactions;</p>
      <p className={styles.indent}>(2) The user uses the developer mode;</p>
      <p className={styles.indent}>(3) Such risks and consequences shall be borne by the user, the counterparty and the
        smart contract issuer
        concerned when the user uses Instant Swap and Swap services.</p>

      <p><b>1.5</b> You understand that GlobalForce is only used as a tool for digital token management. The Company has
        no control over the quality, security or legality of third-party services, the authenticity or accuracy of the
        information, and the ability of the counterparty to fulfill its obligations under the agreement with you. Your
        use of third-party services is at your own discretion. You understand that the transaction and the binding
        contractual relationship are only established between you and your counterparty and are irrelevant to the
        Company. The Company reminds you that you should carefully judge the authenticity, legality and validity of the
        relevant information provided by the third party before using their services. In addition, all risks arising
        from your trading activities with any third party shall be borne by you.</p>

      <p><b>1.6</b> You acknowledge that the Company may provide services for or be affiliated with or otherwise
        interested in both you and your counterparties. You agree to waive any actual or potential conflict of interest
        that may exist with respect to such conduct by us. You may not use this to claim that the Company is legally
        defective in the provision of services; nor does it increase the liability and duty of care of the Company.</p>

      <p><b>1.7</b> The Company does not provide the following forms of guarantee:
      </p>
      <p className={styles.indent}>(1) The services provided by the Company will meet all your needs;</p>
      <p className={styles.indent}>(2) Any technology, product, service, information or other content you obtain through
        the Company's
        services will meet your expectations;</p>
      <p className={styles.indent}>(3) The timeliness, accuracy, completeness and reliability of information captured by
        the Company from
        third-party exchanges, such as digital token market trading information, are guaranteed;</p>
      <p className={styles.indent}>(4) Your counterparties involved in transactions on GlobalForce will fulfill their
        obligations under the
        transaction agreement with you.</p>

      <p><b>1.8</b> You understand that GlobalForce is only used as a tool for digital token management and transaction
        information display. The Company does not provide legal, tax or investment advice or other services. You should
        seek advice from professionals in law, tax, and investment. The Company is not responsible for any investment or
        data losses you may suffer in the course of using the services of the Company.</p>

      <p><b>1.9</b> You understand that the Company may change the user access standards from time to time to limit the
        scope and manner of provision of the services provided for particular groups of users as required by applicable
        laws, regulations, and policies.</p>
    </div>
  )
}
