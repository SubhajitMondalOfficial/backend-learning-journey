import java.util.Arrays;

class Main {
    public static void main(String[] args) {
        int[] arr = {5, 2, 8, 1, 3};

        Arrays.sort(arr);

        for (int x : arr)
            System.out.print(x + " ");
    }
}