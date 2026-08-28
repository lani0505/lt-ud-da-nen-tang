import { Image, StyleSheet, Text, View } from 'react-native';

export default function Myapp() {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/icon.png')}
        style={styles.avatar}
      />
      <Text style={styles.title}>Thông tin sinh viên</Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoText}>Họ và tên: Hoang Lan</Text>
        <Text style={styles.infoText}>MSSV: 23103041</Text>
        <Text style={styles.infoText}>Lớp: CNTT K23</Text>
        <Text style={styles.infoText}>Ngày sinh: 23/01/2005</Text>
        <Text style={styles.infoText}>Địa chỉ: 501 Đường Lê Duẩn, Đắk Lắk</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', // Giữ nền luôn trắng sáng
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0066cc',
    marginBottom: 20,
  },
  infoCard: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    width: '100%',
    maxWidth: 360,
    gap: 10,
  },
  infoText: {
    fontSize: 16,
    color: '#1a202c', // Màu chữ đen rõ ràng
  },
});