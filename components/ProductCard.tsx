import { Product } from '@/constants/products';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  product: Product;
  qty: number;
  onAdd: () => void;
  onDecrease: () => void;
};

export function ProductCard({ product, qty, onAdd, onDecrease }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.emoji}>{product.emoji}</Text>
      <View style={styles.info}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>
          Rp {product.price.toLocaleString('id-ID')}
        </Text>
      </View>

      {qty > 0 ? (
        <View style={styles.qtyControl}>
          <TouchableOpacity style={styles.qtyBtn} onPress={onDecrease}>
            <Text style={styles.qtyBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qtyText}>{qty}</Text>
          <TouchableOpacity
            style={[styles.qtyBtn, styles.qtyBtnFill]}
            onPress={onAdd}
          >
            <Text style={[styles.qtyBtnText, styles.qtyBtnTextFill]}>+</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.addBtn} onPress={onAdd}>
          <Text style={styles.addBtnText}>Tambah</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const DARK = '#1a1a2e';

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 0.5,
    borderColor: '#e0e0e0',
  },
  emoji: {
    fontSize: 24,
    width: 36,
    textAlign: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1a1a1a',
  },
  price: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  addBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: DARK,
    borderRadius: 999,
  },
  addBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnFill: {
    backgroundColor: DARK,
    borderColor: DARK,
  },
  qtyBtnText: {
    fontSize: 18,
    color: '#1a1a1a',
    lineHeight: 22,
  },
  qtyBtnTextFill: {
    color: '#fff',
  },
  qtyText: {
    fontSize: 14,
    fontWeight: '600',
    minWidth: 18,
    textAlign: 'center',
    color: '#1a1a1a',
  },
});
