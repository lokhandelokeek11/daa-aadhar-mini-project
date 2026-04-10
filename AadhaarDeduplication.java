import java.util.*;

class AadhaarRecord {
    String name, dob, address, phone;

    AadhaarRecord(String name, String dob, String address, String phone) {
        this.name = name;
        this.dob = dob;
        this.address = address;
        this.phone = phone;
    }
}

public class AadhaarDeduplication {

    static List<AadhaarRecord> records = new ArrayList<>();
    static Scanner sc = new Scanner(System.in);

    // ---------------- Similarity ----------------
    static boolean similar(String s1, String s2) {
        s1 = s1.toLowerCase();
        s2 = s2.toLowerCase();
        return s1.contains(s2) || s2.contains(s1);
    }

    // ---------------- Backtracking ----------------
    static boolean backtrackMatch(AadhaarRecord a, AadhaarRecord b, int score) {
        if (score >= 3) return true;

        if (similar(a.name, b.name))
            if (backtrackMatch(a, b, score + 1)) return true;

        if (a.dob.equals(b.dob))
            if (backtrackMatch(a, b, score + 1)) return true;

        if (similar(a.address, b.address))
            if (backtrackMatch(a, b, score + 1)) return true;

        if (a.phone.equals(b.phone))
            if (backtrackMatch(a, b, score + 1)) return true;

        return false;
    }

    static boolean isDuplicate(AadhaarRecord a, AadhaarRecord b) {
        return backtrackMatch(a, b, 0);
    }

    // ---------------- Divide & Conquer ----------------
    static void deduplicate(List<AadhaarRecord> records) {
        if (records.size() <= 1) return;

        int mid = records.size() / 2;

        List<AadhaarRecord> left = new ArrayList<>(records.subList(0, mid));
        List<AadhaarRecord> right = new ArrayList<>(records.subList(mid, records.size()));

        deduplicate(left);
        deduplicate(right);

        mergeAndCheck(left, right);
    }

    // ---------------- Merge + Heuristic ----------------
    static void mergeAndCheck(List<AadhaarRecord> left, List<AadhaarRecord> right) {
        for (AadhaarRecord a : left) {
            for (AadhaarRecord b : right) {

                // Blocking using DOB
                if (!a.dob.equals(b.dob)) continue;

                if (isDuplicate(a, b)) {
                    System.out.println("\nDuplicate Found:");
                    System.out.println("Record 1: " + a.name + ", " + a.address);
                    System.out.println("Record 2: " + b.name + ", " + b.address);
                    System.out.println("------------------------");
                }
            }
        }
    }

    // ---------------- Add Record ----------------
    static void addRecord() {
        System.out.print("Enter Name: ");
        String name = sc.nextLine();

        System.out.print("Enter DOB (YYYY-MM-DD): ");
        String dob = sc.nextLine();

        System.out.print("Enter Address: ");
        String address = sc.nextLine();

        System.out.print("Enter Phone: ");
        String phone = sc.nextLine();

        records.add(new AadhaarRecord(name, dob, address, phone));
        System.out.println("Record Added Successfully!\n");
    }

    // ---------------- Display Records ----------------
    static void displayRecords() {
        System.out.println("\nAll Records:");
        for (int i = 0; i < records.size(); i++) {
            AadhaarRecord r = records.get(i);
            System.out.println((i + 1) + ". " + r.name + " | " + r.dob + " | " + r.address + " | " + r.phone);
        }
        System.out.println();
    }


    static void deleteDuplicates() {

    Set<Integer> toRemove = new HashSet<>();

    for (int i = 0; i < records.size(); i++) {
        for (int j = i + 1; j < records.size(); j++) {

            AadhaarRecord a = records.get(i);
            AadhaarRecord b = records.get(j);

            // Blocking using DOB
            if (!a.dob.equals(b.dob)) continue;

            if (isDuplicate(a, b)) {
                toRemove.add(j); // mark duplicate index
            }
        }
    }

    // Remove duplicates (from last index to avoid shifting issues)
    List<AadhaarRecord> updated = new ArrayList<>();

    for (int i = 0; i < records.size(); i++) {
        if (!toRemove.contains(i)) {
            updated.add(records.get(i));
        }
    }

    records = updated;

    System.out.println("\nDuplicates Removed Successfully!");
    displayRecords();
}

    // ---------------- Preload 20 Records ----------------
    static void loadSampleData() {

        records.add(new AadhaarRecord("Rahul Sharma", "1999-01-01", "Pune", "1111"));
        records.add(new AadhaarRecord("R. Sharma", "1999-01-01", "Pune MH", "1111"));

        records.add(new AadhaarRecord("Amit Patil", "2000-05-10", "Mumbai", "2222"));
        records.add(new AadhaarRecord("Amit P.", "2000-05-10", "Mumbai Maharashtra", "2222"));

        records.add(new AadhaarRecord("Sneha Joshi", "1998-07-21", "Nashik", "3333"));
        records.add(new AadhaarRecord("S. Joshi", "1998-07-21", "Nashik MH", "3333"));

        records.add(new AadhaarRecord("Priya Desai", "1997-03-15", "Surat", "4444"));
        records.add(new AadhaarRecord("P. Desai", "1997-03-15", "Surat Gujarat", "4444"));

        records.add(new AadhaarRecord("Rohit Verma", "1996-11-11", "Delhi", "5555"));
        records.add(new AadhaarRecord("R. Verma", "1996-11-11", "Delhi NCR", "5555"));

        records.add(new AadhaarRecord("Neha Singh", "1995-08-08", "Lucknow", "6666"));
        records.add(new AadhaarRecord("N. Singh", "1995-08-08", "Lucknow UP", "6666"));

        records.add(new AadhaarRecord("Karan Mehta", "1994-04-04", "Ahmedabad", "7777"));
        records.add(new AadhaarRecord("K. Mehta", "1994-04-04", "Ahmedabad Gujarat", "7777"));

        records.add(new AadhaarRecord("Anjali Gupta", "2001-09-09", "Indore", "8888"));
        records.add(new AadhaarRecord("A. Gupta", "2001-09-09", "Indore MP", "8888"));

        records.add(new AadhaarRecord("Vikas Yadav", "1993-12-12", "Patna", "9999"));
        records.add(new AadhaarRecord("V. Yadav", "1993-12-12", "Patna Bihar", "9999"));

        records.add(new AadhaarRecord("Extra Person", "2002-02-02", "Chennai", "1010"));
        records.add(new AadhaarRecord("Unique User", "2003-03-03", "Bangalore", "2020"));

        System.out.println("20+ Sample Records Loaded!\n");
    }

    // ---------------- Main Menu ----------------
    public static void main(String[] args) {

        int choice;

        do {
            System.out.println("===== Aadhaar Deduplication System =====");
            System.out.println("1. Load Sample Data (20 Records)");
            System.out.println("2. Add Record");
            System.out.println("3. Display Records");
            System.out.println("4. Find Duplicates");
            System.out.println("5. Delete Duplicates & Show Updated Records");
            System.out.println("6. Exit");
            System.out.print("Enter choice: ");

            choice = Integer.parseInt(sc.nextLine());

            switch (choice) {
    case 1:
        loadSampleData();
        break;

    case 2:
        addRecord();
        break;

    case 3:
        displayRecords();
        break;

    case 4:
        System.out.println("\nChecking duplicates...\n");
        deduplicate(records);
        break;

    case 5:
        deleteDuplicates();
        break;

    case 6:
        System.out.println("Exiting...");
        break;

    default:
        System.out.println("Invalid choice!\n");
}
        } while (choice != 6);
    }
}