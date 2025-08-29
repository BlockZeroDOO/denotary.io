import { forwardRef, useEffect, useState } from "react";

import { clsx } from "library";
import { Loader } from "components";

import styles from "./Layout.module.sass";

export type TLayoutProps = TForwardProps<{}, 'div'>;

export const Layout = forwardRef<HTMLDivElement, TLayoutProps>(
  (
    {
      className,
      children,
      ...props
    },
    ref
  ) => {
    const [isHydrating, setIsHydrating] = useState(true)
    const [imagesLoaded, setImagesLoaded] = useState(false)

    // Handle hydration completion
    useEffect(() => {
      if (typeof window !== 'undefined') {
        // Small delay to ensure DOM is ready
        const timer = setTimeout(() => {
          setIsHydrating(false)
        }, 100)
        return () => clearTimeout(timer)
      }
    }, [])

    // Handle critical images loading
    useEffect(() => {
      if (typeof window !== 'undefined' && !isHydrating) {
        const images = document.querySelectorAll('img')
        const imagePromises = Array.from(images).map(img => {
          if (img.complete) {
            return Promise.resolve()
          }
          return new Promise(resolve => {
            img.onload = resolve
            img.onerror = resolve
          })
        })

        Promise.all(imagePromises).then(() => {
          setTimeout(() => setImagesLoaded(true), 200)
        })
      }
    }, [isHydrating])

    // Show loader during hydration or while critical images are loading
    const showLoader = isHydrating || !imagesLoaded

    return (
      <div
        ref={ref}
        className={clsx(styles.layout, className)}
        {...props}
      >
        {showLoader && (
          <Loader
            overlayColor="#d9d9d9"
            indicator={false}
            size={60}
            fullScreen
          />
        )}
        <div
          className={styles.content}
          style={{
            opacity: showLoader ? 0 : 1,
            transition: 'opacity 1s ease-in-out',
            pointerEvents: showLoader ? 'none' : 'auto'
          }}
        >
          {children}
        </div>
      </div>
    );
  }
);
