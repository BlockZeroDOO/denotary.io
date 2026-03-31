import React from "react";
import { Link } from "react-router-dom";

import styles from "./Imprint.module.sass";

export const ImprintPage = () => {
  return (
    <div className={styles.container}>
      <h1>Imprint</h1>
      <p>Swiss Tech Corp AG<br />
        Bann 7<br />
        CH-6312 Steinhausen<br />
        Canton of Zug, Switzerland</p>

      <p>Company Registration: CHE-166.097.775 (Commercial Register of the Canton of Zug)<br />
        UID: CHE-166.097.775<br />
        VAT Number: CHE-166.097.775 MwSt<br />
        Board of Directors: VRP Bendicht F. H&uuml;gli, Dirk Sch&ouml;ttelndreier, Harald Volk<br />
        Contact Email: <a href="mailto:cmo@swisstechcapital.com">cmo@swisstechcapital.com</a><br />
        Website: <a href="https://swisstechcapital.com" target="_blank" rel="noopener">https://swisstechcapital.com</a><br />
        Place of Jurisdiction: Zug, Switzerland<br />
        Applicable Law: Swiss law only (Obligationenrecht and Data Protection Act DSG).</p>

      <p>Swiss Tech Corp AG is a company limited by shares under Swiss law (Aktiengesellschaft)<br />
        pursuant to Articles 620 et seq. of the Swiss Code of Obligations (OR).</p>

      <p>Note: Swiss Tech Corp AG is not a bank and does not provide financial intermediation<br />
        services within the meaning of the Swiss Banking Act (BA)</p>
      <p><Link to="/">Main page</Link></p>
    </div>
  )
}
