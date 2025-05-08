import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Button, Card, DetailedInfo, Input, Stats, Tag, TagColor } from "components";
import { RootState } from "store";
import { getAccount } from "api";
import { setAccount } from "../Account/Account.slice";
import { getSocket } from "utils";
import { ReactComponent as NETIcon } from 'icons/NETIcon.svg'
import { ReactComponent as DownloadIcon } from 'icons/downloadIcon.svg'

import styles from "./Deploy.module.sass";

export const DeployPage = () => {
  const [contract, setContract] = React.useState('');
  const [executeFile, setExecuteFile] = React.useState('');
  const [files, setFiles] = React.useState<any>([]);
  const [status, setStatus] = React.useState<'initial' | 'build' | 'deploy'>('initial');
  const [error, setError] = React.useState<string>('');
  const [id, setId] = React.useState('');
  const [abi, setAbi] = useState()
  const [wasm, setWasm] = useState()

  const fileInputRef = useRef<HTMLInputElement>(null);

  const connected = useSelector((state: RootState) => state.realtime.connected)
  const transactionResponse = useSelector((state: RootState) => state.realtime.transactionResponse)
  const dispatch = useDispatch()

  const account = localStorage.getItem('account')

  const getAccountData = async (account: string) => {
    await getAccount(account)
      .then((response) => {
        if (!response.error) {
          dispatch(setAccount(response))
        }
      })
  }

  useEffect(() => {
    const account = localStorage.getItem('account')

    if (connected && account) {
      getAccountData(account)
    }
  }, [connected]);

  const sendSource = async (formData: any) => {
    try {
      const resp = await fetch(`https://dev-build.globalforce.io/api/source/upload/${contract}/${executeFile}`, {
        method: "POST",
        body: formData
      })
      const data = await resp.json();
      if (resp.ok) {
        setStatus('build')
        setId(data.result?.id)
      } else {
        setError(data.error ?? 'Error sending data')
      }
    } catch (err) {
      setError('Error sending data')
    }
  }

  const sendBuild = async () => {
    setError('')

    try {
      const resp = await fetch(`https://build.dev.globalforce.io/api/source/build/${id}`, { method: "GET", })
      const data = await resp.json();
      if (resp.ok && data.result) {
        setStatus('deploy')
        setAbi(data.result.abi)
        setWasm(data.result.wasm)
      } else {
        setError(data.error ?? 'Error sending data')
      }
    } catch (err) {
      setError('Error sending data')
    }
  }

  const handleFile = (e: any) => {
    setFiles([])
    setError('')

    const formData = new FormData();
    for (let i = 0; i < e.target.files.length; i++) {
      formData.append(e.target.files[i].name, e.target.files[i]);
      setFiles((files: any) => [...files, e.target.files[i].name])
    }

    sendSource(formData)
  }

  const deployContract = () => {
    setError('')

    if (connected) {
      const socket = getSocket()

      const data = JSON.stringify({
        action: 'transaction',
        status: 'request',
        args: [
          {
            account: 'eosio',
            name: 'setcode',
            data: {
              account,
              vmtype: 0,
              vmversion: 0,
              code: wasm
            }
          },
          {
            account: 'eosio',
            name: 'setabi',
            data: {
              account,
              abi
            }
          }
        ],
        result: {}
      })

      socket?.send(data)
    }
  }

  useEffect(() => {
    if (transactionResponse && transactionResponse.result.error) {
      setError(transactionResponse.result.error)
    }
  }, [transactionResponse])

  return (
    <div className={styles.container}>
      <div className={styles.heading}>
        <h1 className={styles.title}>GlobalForce Developer Portal</h1>
        <p className={styles.subtitle}>GlobalForce is an open-source blockchain ecosystem that provides developers with
          a business platform to build high-performance blockchain applications.</p>
      </div>

      <div className={styles.block}>
        <h2 className={styles.cardTitle}>Build & Deploy</h2>

        <Card className={styles.card}>
          <div className={styles.info}>
            <DetailedInfo/>
            <Stats/>

            {files.length > 0 &&
                <div className={styles.contract}>
                    <p className={styles.contractTitle}>Contract files</p>

                    <div className={styles.files}>
                      {files.map((file: any, index: number) =>
                        <div key={index}>
                          <Tag key={index} color={TagColor.Green} value={file}/>
                        </div>
                      )}
                    </div>
                </div>
            }

            {error.length > 0 &&
                <div className={styles.error}>
                  {error}
                </div>
            }
          </div>

          {status !== 'deploy' ?
            <form
              className={styles.form}
              onSubmit={(e) => e.preventDefault()}
            >
              <div className={styles.input}>
                <Input
                  value={contract}
                  onChange={(e) => setContract(e.target.value)}
                  placeholder='contract'
                  disabled={status !== 'initial'}
                />
              </div>
              <div className={styles.input}>
                <Input
                  value={executeFile}
                  onChange={(e) => setExecuteFile(e.target.value)}
                  placeholder='execute file'
                  disabled={status !== 'initial'}
                />
              </div>

              <div className={styles.buttonWrap}>
                {status === 'initial' &&
                    <Button
                        className={styles.button}
                        onClick={() => {
                          if (fileInputRef.current) {
                            fileInputRef.current.click();
                          }
                        }}
                    >
                        Add Files to Build
                    </Button>
                }

                {status === 'build' &&
                    <Button
                        className={styles.button}
                        onClick={sendBuild}
                    >
                        Build Contract
                    </Button>
                }
              </div>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFile}
                multiple
              />
            </form>
            :
            <div className={styles.deploy}>
              <div className={styles.buttonWrap}>
                <Button
                  className={styles.button}
                  onClick={deployContract}
                >
                  Deploy Contract
                </Button>
              </div>

              <div className={styles.linksContainer}>
                <div className={styles.linkBox}>
                  <div className={styles.iconWrap}>
                    <NETIcon className={styles.icon}/>
                  </div>

                  <div className={styles.linkInfo}>
                    <Tag color={TagColor.Green} value={`${contract}.wasm`}/>

                    <a
                      className={styles.link}
                      href={`https://build.dev.globalforce.io/api/source/result/${id}/wasm`}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      Download <span className={styles.downloadIconWrap}><DownloadIcon/></span>
                    </a>
                  </div>
                </div>

                <div className={styles.linkBox}>
                  <div className={styles.iconWrap}>
                    <NETIcon className={styles.icon}/>
                  </div>

                  <div className={styles.linkInfo}>
                    <Tag color={TagColor.Green} value={`${contract}.abi`}/>

                    <a
                      className={styles.link}
                      href={`https://build.dev.globalforce.io/api/source/result/${id}/abi`}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      Download <span className={styles.downloadIconWrap}><DownloadIcon/></span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          }
        </Card>
      </div>
    </div>
  )
}
