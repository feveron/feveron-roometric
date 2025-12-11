import React, { createContext, useState, useContext } from "react";

type DeviceContextType = {
  deviceId: string;
  setDeviceId: (id: string) => void;
};

export const DeviceContext = createContext<DeviceContextType>({
  deviceId: "",
  setDeviceId: () => {},
});

export const useDevice = () => useContext(DeviceContext);

export const DeviceProvider = ({ children }: any) => {
  const [deviceId, setDeviceId] = useState("1");

  return (
    <DeviceContext.Provider value={{ deviceId, setDeviceId }}>
      {children}
    </DeviceContext.Provider>
  );
};
