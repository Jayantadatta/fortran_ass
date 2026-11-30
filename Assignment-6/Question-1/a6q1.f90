program a6q1
    implicit none
    integer, parameter :: n = 50
    integer :: a(n), b(n), x(3), i, j, k, m, t, comp, swap
    real :: r(n)
    open(10, file='in_a6q1.txt')
    open(20, file='out_a6q1.txt')
    read(10,*) k, x
    call random_number(r)
    a = int(500*r) + 1
    write(20,*) '(a) 50 random integers'
    write(20,'(10i5)') a
    b = a
    comp = 0
    swap = 0
    do i = 1, n - 1
        do j = 1, n - i
            comp = comp + 1
            if (b(j) > b(j+1)) then
                t = b(j)
                b(j) = b(j+1)
                b(j+1) = t
                swap = swap + 1
            end if
        end do
    end do
    write(20,*) '(b) Bubble sort'
    write(20,'(10i5)') b
    write(20,*) 'Comparisons =', comp, '  Swaps =', swap
    do j = 2, n
        i = 1
        do while (a(j) > a(i))
            i = i + 1
        end do
        m = a(j)
        a(i+1:j) = a(i:j-1)
        a(i) = m
    end do
    write(20,*) '(c) Insertion sort'
    write(20,'(10i5)') a
    write(20,*) 'k =', k, '  k-th smallest =', a(k)
    write(20,*) '(d) Binary search (position 0 = not present)'
    do t = 1, 3
        i = 1
        j = n
        do while (i < j)
            m = (i + j)/2
            if (x(t) > a(m)) then
                i = m + 1
            else
                j = m
            end if
        end do
        if (x(t) /= a(i)) i = 0
        write(20,*) 'Value =', x(t), '  Position =', i
    end do
end program a6q1
