import React, {createContext, useState, useEffect, useCallback} from 'react';
import NetInfo from '@react-native-community/netinfo';

export const NetworkContext = createContext<null>(null);

export const NetworkProvider = ({children}) => {
  const [isConnected, setIsConnected] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const triggerRefresh = useCallback(() => {
    setRefreshKey(prevKey => prevKey + 1);
  }, []);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected && !isConnected) {
        setIsConnected(true);
        triggerRefresh();
      } else if (!state.isConnected) {
        setIsConnected(false);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [isConnected, triggerRefresh]);

  return (
    <NetworkContext.Provider value={{isConnected, refreshKey, triggerRefresh}}>
      {children}
    </NetworkContext.Provider>
  );
};
