import React, { forwardRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { ReactComponent as SearchIcon } from "../../assets/icons/searchIcon.svg";
import { ReactComponent as VectorIcon } from "../../assets/icons/vectorIcon.svg";
import { Input } from "../Input";
import { IAccountList } from "../../api/getAccountList";
import { getAccountList } from "../../api";

import styles from "./Search.module.sass";

export const Search = forwardRef<HTMLDivElement>(({}, ref) => {
  const [inputValue, setInputValue] = useState('')
  const [accountList, setAccountList] = useState<IAccountList>()
  const [showResults, setShowResults] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()

  const onlyNumbers = /^\d+$/

  const search = () => {
    if (inputValue === '') {

      return
    } else if (onlyNumbers.test(inputValue)) {
      navigate(`/block/${inputValue}`)
    } else if (inputValue.slice(0, 3) === 'EOS') {
      searchAccounts()
    } else if (inputValue.length <= 12) {
      navigate(`/account/${inputValue.toLowerCase()}/`)
      navigate(0)
    } else {
      navigate(`/transaction/${inputValue}`)
    }
  }

  const searchAccounts = async () => {
    await getAccountList(inputValue, 100, 0)
      .then((list) => {
        setAccountList(list)
        setShowResults(true)
      })
      .catch(() => {
        location.pathname === '/404' ? navigate(0) : navigate('/404')
      })
  }

  return (
    <div
      className={styles.container}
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
                  href={`/account/${account}/`}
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
