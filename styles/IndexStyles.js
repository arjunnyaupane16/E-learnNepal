import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingTop: 50,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: 'black',
  },
  topRightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scrollContainer: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  drawerItem: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingVertical: 12,
  paddingHorizontal: 16,
},
drawerTextGroup: {
  marginLeft: 12,
},
drawerTitle: {
  fontSize: 15,
  fontWeight: '600',
},
drawerSubtitle: {
  fontSize: 12,
  color: '#666',
},
logoutButton: {
  marginTop: 30,
  marginHorizontal: 16,
  backgroundColor: '#EA4C89',
  paddingVertical: 12,
  borderRadius: 10,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
},
logoutText: {
  color: '#fff',
  fontWeight: '600',
  marginLeft: 8,
},

});
