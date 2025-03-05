import React, {
  createContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import NetInfo from '@react-native-community/netinfo';

export const NetworkContext = createContext<null>(null);

export const NetworkProvider = ({children}) => {
  const [isConnected, setIsConnected] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isServerDown, setIsServerDown] = useState(false);
   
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
  const myContext = useMemo(() => {
    return {
      setServerDown: async (data: any) => {
        //console.log(data,"data");
        if(data===true){
          setIsServerDown(data);

        }else{
          setIsServerDown(data);
          triggerRefresh();
        }
        
      },
    };
  }, []);
  return (
    <NetworkContext.Provider
      value={{
        ...myContext,
        isConnected,
        isServerDown,
         refreshKey,
        triggerRefresh,
      }}>
      {children}
    </NetworkContext.Provider>
  );
};
