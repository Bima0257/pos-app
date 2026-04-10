import { CartItem as CartItemType } from '@/constants/products';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  item: CartItemType;
  onRemove: () => void;
};

export function CartItemRow({ item, onRemove }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.emoji}>{item.emoji}</Text>
      <View style={styles.info}>
        <Text style={styles.name}>
          {item.name} ×{item.qty}
        </Text>
        <Text style={styles.pricePerPcs}>
          Rp {item.price.toLocaleString('id-ID')} / pcs
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.subtotal}>
          Rp {(item.price * item.qty).toLocaleString('id-ID')}
        </Text>
        <TouchableOpacity onPress={onRemove}>
          <Text style={styles.removeText}>Hapus</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 6,
    borderWidth: 0.5,
    borderColor: '#e0e0e0',
  },
  emoji: {
    fontSize: 18,
    width: 28,
    textAlign: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 8,
  },
  name: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1a1a1a',
  },
  pricePerPcs: {
    fontSize: 11,
    color: '#999',
    marginTop: 1,
  },
  right: {
    alignItems: 'flex-end',
  },
  subtotal: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  removeText: {
    fontSize: 11,
    color: '#e24b4a',
    marginTop: 2,
  },
});
