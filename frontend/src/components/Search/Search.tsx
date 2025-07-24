import React, { forwardRef, useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { Input } from "../Input";
import { getAccountList, IAccountList } from "api";
import { RootState } from "store";
import { clsx } from "library";
import { ReactComponent as SearchIcon } from "icons/searchIcon.svg";
import { ReactComponent as VectorIcon } from "icons/vectorIcon.svg";

import styles from "./Search.module.sass";

export const Search = forwardRef<HTMLDivElement>(({}, ref) => {
  const [inputValue, setInputValue] = useState('')
  const [accountList, setAccountList] = useState<IAccountList>()
  const [showResults, setShowResults] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()

  const testnet = useSelector((state: RootState) => state.info.testnet)

  const onlyNumbers = /^\d+$/

  const search = () => {
    if (inputValue === '') {
      return
    } else if (onlyNumbers.test(inputValue)) {
      navigate(`/block/${inputValue}`)
      window.scrollTo(0, 0)
    } else if (inputValue.slice(0, 3) === 'EOS') {
      searchAccounts()
    } else if (inputValue.length <= 12) {
      navigate(`/account/${inputValue.toLowerCase()}`)
      window.scrollTo(0, 0)
    } else {
      navigate(`/transaction/${inputValue}`)
      window.scrollTo(0, 0)
    }
  }

  const searchAccounts = async () => {
    await getAccountList(inputValue, 100, 0)
      .then((list) => {
        if (list.error) {
          location.pathname === '/404' ? navigate(0) : navigate('404')
          window.scrollTo(0, 0)
        } else {
          setAccountList(list)
          setShowResults(true)
        }
      })
  }

  useEffect(() => {
    const inputElement = document.getElementById('search') as HTMLInputElement;
    if (inputElement) {
      inputElement.focus();
    }
  }, []);

  return (
    <div
      className={clsx(styles.container, [styles.containerTN, testnet])}
      ref={ref}
    >
      <form
        className={styles.search}
        onSubmit={(event) => {
          search()
          event.preventDefault()
        }}
      >
        <SearchIcon className={styles.searchIcon}/>

        <Input
          id="search"
          value={inputValue}
          placeholder='Search...'
          onChange={(e) => {
            setInputValue(e.target.value)
            setShowResults(false)
          }}
        />

        {inputValue.length > 0 &&
            <button
                type="submit"
                className={styles.vectorIcon}
            >
                <VectorIcon/>
            </button>
        }
      </form>

      {showResults && accountList &&
          <div className={styles.results}>

            {accountList.account_names.map((account, index) =>

              <div className={styles.account} key={index}>
                <span className={styles.title}>Account</span>
                <a
                  className={styles.name}
                  href={`/account/${account}`}
                  onClick={(event) => {
                    event.preventDefault()
                    navigate(`/account/${account}`)
                  }}
                >
                  {account}
                </a>
              </div>
            )}

          </div>
      }
    </div>
  )
})
