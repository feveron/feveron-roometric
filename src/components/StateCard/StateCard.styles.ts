import { StyleSheet } from "react-native";
import Colors from "../../theme/colors";

const styles = StyleSheet.create({
  container: { 
    padding: 16,
    borderColor: Colors.lightGrey,
    borderWidth: 1,
    borderRadius: 10,
    flexDirection: 'column',
},
  header: { 
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
},
bgblock:{
    width: 39,
    height: 39,
    backgroundColor: Colors.lightGrey,
    borderRadius: 15,
    marginRight: 9,
    justifyContent: 'center',
    alignItems: 'center', 
},
  wrapper:{
    flex:1,
    flexDirection: 'column',
},
  label: { 
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white
},
  level: { 
    fontSize: 14,
    color: '#8C9AAF',
    marginRight: 8,
},
percentContainer: {
  flexDirection: 'row',
  alignItems: 'flex-end',
},
percentNumber: {
  fontSize: 16,
  fontWeight: 'bold',
  color: 'white',
},
percentUnit: {
  fontSize: 12,     // менше
  fontWeight: '400', // тонше
  color: 'white',
  marginLeft: 2,    // невеликий відступ
},

  barFill: {
    height: '100%',
    borderRadius: 6,
  },
  barBackground: {
  height: 12,
  borderRadius: 6,
  overflow: 'hidden',
  position: 'relative',
},

gradientFill: StyleSheet.absoluteFill,

barMask: {
  height: '100%',
  backgroundColor: Colors.lightGrey,
  position: 'absolute',
  right: 0,
},

});

export default styles;