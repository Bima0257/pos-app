import { useRouter } from 'expo-router';
import {
  Alert,
  FlatList,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { CartItemRow } from '@/components/CartItemRow';
import { ProductCard } from '@/components/ProductCard';
import { PRODUCTS } from '@/constants/products';
import { useCart } from '@/context/CartContext';

export default function HomeScreen() {
  const router = useRouter();
  const {
    cart,
    addToCart,
    decreaseQty,
    removeFromCart,
    checkout,
    getQty,
    getTotal,
  } = useCart();

  const handleCheckout = () => {
    if (cart.length === 0) return;

    Alert.alert(
      'Konfirmasi Pembayaran',
      `Total: Rp ${getTotal().toLocaleString('id-ID')}\n\nLanjutkan transaksi?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Bayar',
          onPress: () => {
            const trx = checkout();
            if (trx) {
              router.push({ pathname: '/modal', params: { trxId: trx.id } });
            }
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle='light-content' backgroundColor='#1a1a2e' />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerSub}>POS Sederhana</Text>
        <Text style={styles.headerTitle}>Kasir</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Daftar Produk */}
        <Text style={styles.sectionLabel}>Menu</Text>
        <FlatList
          data={PRODUCTS}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              qty={getQty(item.id)}
              onAdd={() => addToCart(item)}
              onDecrease={() => decreaseQty(item.id)}
            />
          )}
        />

        {/* Keranjang */}
        <Text style={[styles.sectionLabel, { marginTop: 20 }]}>Keranjang</Text>
        {cart.length === 0 ? (
          <View style={styles.emptyCart}>
            <Text style={styles.emptyCartText}>Belum ada item dipilih</Text>
          </View>
        ) : (
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <CartItemRow
                item={item}
                onRemove={() => removeFromCart(item.id)}
              />
            )}
          />
        )}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Pembayaran</Text>
          <Text style={styles.totalAmount}>
            Rp {getTotal().toLocaleString('id-ID')}
          </Text>
        </View>
        <TouchableOpacity
          style={[
            styles.checkoutBtn,
            cart.length === 0 && styles.checkoutBtnDisabled,
          ]}
          onPress={handleCheckout}
          disabled={cart.length === 0}
          activeOpacity={0.8}
        >
          <Text style={styles.checkoutBtnText}>Bayar Sekarang</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const DARK = '#1a1a2e';

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f5f0' },
  header: {
    backgroundColor: DARK,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  headerSub: { color: 'rgba(255,255,255,0.5)', fontSize: 12, marginBottom: 2 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: '600' },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 8 },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  emptyCart: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#e0e0e0',
  },
  emptyCartText: { color: '#aaa', fontSize: 13 },
  footer: {
    backgroundColor: '#fff',
    borderTopWidth: 0.5,
    borderTopColor: '#e0e0e0',
    padding: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  totalLabel: { fontSize: 14, color: '#888' },
  totalAmount: { fontSize: 20, fontWeight: '700', color: '#1a1a1a' },
  checkoutBtn: {
    backgroundColor: DARK,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  checkoutBtnDisabled: { opacity: 0.4 },
  checkoutBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
});
