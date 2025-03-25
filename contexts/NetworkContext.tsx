import React, {
  createContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import NetInfo from '@react-native-community/netinfo';
// import {useNavigation} from '@react-navigation/native';
export const NetworkContext = createContext<null>(null);

export const NetworkProvider = ({children}) => {
  const [isConnected, setIsConnected] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isServerDown, setIsServerDown] = useState(false);
  //  const navigation =useNavigation()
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

  const setServerDown = useCallback((data: any) => {
    setIsServerDown(data);
  }, []);

  useEffect(() => {

    if (isServerDown) {
 console.log("Server down timeout triggered. initial trigggerr");
      const errorTimeoutId = setTimeout(() => {
        console.log("Server down timeout triggered.");
        // setIsServerDown(false)
        triggerRefresh();
      }, 6000);

      return () => clearTimeout(errorTimeoutId); // Cleanup timeout on unmount or state change
    }
  }, [isServerDown, triggerRefresh]);

  // Memoized context
  const myContext = useMemo(() => ({
    setServerDown,
  }), [setServerDown]);


  // const myContext = useMemo(() => {
  //   return {
  //     setServerDown: async (data: any) => {
  //       //console.log(data,"data");
  //       // if(data===true){
  //         setIsServerDown(data);
  //         const errorTimeoutId = setTimeout(() => {
  //           console.log("dddddddddddddddd");
  //           //navigation.goBack()
            
  //           triggerRefresh();
            
  //       }, 5000);
        
  //       return () => clearTimeout(errorTimeoutId);
          


  //       // }else{
  //       //   setIsServerDown(data);
  //       //   triggerRefresh();
  //       // }
        
  //     },
  //   };
  // }, [isServerDown,triggerRefresh]);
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