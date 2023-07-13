import React from "react";

import { ReactComponent as RAMIcon } from '../../../../../assets/icons/RAMIcon.svg'
import { ReactComponent as CPUIcon } from '../../../../../assets/icons/CPUIcon.svg'
import { ReactComponent as NETIcon } from '../../../../../assets/icons/NETIcon.svg'
import { clsx } from "../../../../../library";
import { IAccountDetailed } from "../../../../../api/getAccount";

import styles from "./Stats.module.sass";

interface IStats {
  accountDetailed: IAccountDetailed | undefined
}

export const Stats = ({ accountDetailed }: IStats) => {
  const percent = (value: number) => {
    if (isNaN(value)) return 0.1;
    if (value === Infinity) return 0.1;
    if (value === 0) return 0.1;
    if (value < 5) return 5;
    return value
  }

  const formatBytes = (bytes: number, decimals?: number) => {
    if (bytes === 0) return '0 B';
    if (bytes < 0) {
      bytes = bytes * -1
    }
    const k = 1024,
      dm = decimals && decimals <= 0 ? 0 : decimals || 2,
      sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'],
      i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  const total = (value: number) => {
    if (isNaN(value)) return 0;
    if (value === 0) return 0;
    if (value < 0.01) return 0.01;
    return value;
  }

  const timeConversion = (sec: number) => {
    if (sec < 0) {
      sec = sec * -1
    }
    const seconds = sec.toFixed(2);
    const minutes = (sec / 60).toFixed(2);
    const hours = (sec / (60 * 60)).toFixed(2);
    const days = (sec / (60 * 60 * 24)).toFixed(2);
    if (parseInt(seconds) < 60) {
      return seconds + " Sec";
    } else if (parseInt(minutes) < 60) {
      return minutes + " Min";
    } else if (parseInt(hours) < 24) {
      return hours + " Hrs";
    } else {
      return days + " Days"
    }
  }

  console.log(percent(3215 / -1 * 100))

  const ramPercent = accountDetailed && percent(accountDetailed?.ram_usage / accountDetailed?.ram_quota * 100)
  const cpuPercent = accountDetailed && percent(accountDetailed?.cpu_limit.used / accountDetailed?.cpu_limit.max * 100)
  const netPercent = accountDetailed && percent(accountDetailed?.net_limit.used / accountDetailed?.net_limit.max * 100)

  return (
    <div className={styles.container}>

      <div className={styles.stat}>
        <div className={styles.content}>
          <div className={styles.titleBox}>
            <div className={styles.iconWrap}><RAMIcon className={styles.icon}/></div>
            <p className={styles.title}>
              RAM - {ramPercent}%
            </p>
          </div>
          <span className={styles.text}>
            {accountDetailed && formatBytes(accountDetailed.ram_usage)} / {accountDetailed && formatBytes(accountDetailed.ram_quota)}
          </span>
        </div>

        <div className={styles.progressBar}>
          <div className={clsx(styles.progress, styles.ram)} style={{ width: `${ramPercent}%` }}/>
        </div>
      </div>

      <div className={styles.stat}>
        <div className={styles.content}>
          <div className={styles.titleBox}>
            <div className={styles.iconWrap}><CPUIcon className={styles.icon}/></div>
            <p className={styles.title}>CPU - {cpuPercent}%</p>
          </div>
          <span className={styles.text}>
            {accountDetailed && timeConversion(total(accountDetailed.cpu_limit.used / 1000000))} / {accountDetailed && timeConversion(accountDetailed.cpu_limit.max / 1000000)}
          </span>
        </div>

        <div className={styles.progressBar}>
          <div className={clsx(styles.progress, styles.cpu)} style={{ width: `${cpuPercent}%` }}/>
        </div>
      </div>

      <div className={styles.stat}>
        <div className={styles.content}>
          <div className={styles.titleBox}>
            <div className={styles.iconWrap}><NETIcon className={styles.icon}/></div>
            <p className={styles.title}>NET - {netPercent}%</p>
          </div>
          <span className={styles.text}>
            {accountDetailed && formatBytes(accountDetailed.net_limit.used)} / {accountDetailed && formatBytes(accountDetailed.net_limit.max)}
          </span>
        </div>

        <div className={styles.progressBar}>
          <div className={clsx(styles.progress, styles.net)} style={{ width: `${netPercent}%` }}/>
        </div>
      </div>

    </div>
  )
}
