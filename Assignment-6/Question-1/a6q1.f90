program a6q1
    implicit none
    integer, parameter :: n = 50
    integer :: a(n), b(n), c(n), x(3), seed(50)
    integer :: i, j, k, m, t, comp, swap, loc
    real :: r
    open(10, file='in_a6q1.txt')
    open(20, file='out_a6q1.txt')
    read(10,*) k
    read(10,*) (x(i), i = 1, 3)
    seed = 12345
    call random_seed(put=seed)
    do i = 1, n
        call random_number(r)
        a(i) = int(500*r) + 1
    end do
    write(20,*) '(a) 50 random integers between 1 and 500'
    write(20,'(10i5)') (a(i), i = 1, n)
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
    write(20,*)
    write(20,*) '(b) Bubble sort'
    write(20,'(10i5)') (b(i), i = 1, n)
    write(20,'(a, i6)') ' Comparisons = ', comp
    write(20,'(a, i6)') ' Swaps       = ', swap
    c = a
    do j = 2, n
        i = 1
        do while (c(j) > c(i))
            i = i + 1
        end do
        m = c(j)
        do t = 0, j - i - 1
            c(j-t) = c(j-t-1)
        end do
        c(i) = m
    end do
    write(20,*)
    write(20,*) '(c) Insertion sort'
    write(20,'(10i5)') (c(i), i = 1, n)
    write(20,'(a, i3, a, i5)') ' k = ', k, '   k-th smallest element = ', c(k)
    write(20,*)
    write(20,*) '(d) Binary search'
    do i = 1, 3
        loc = bsearch(x(i))
        if (loc > 0) then
            write(20,'(i6, a, i4)') x(i), ' is found at position ', loc
        else
            write(20,'(i6, a, i2, a)') x(i), ' is not present (location = ', loc, ')'
        end if
    end do
contains
    integer function bsearch(v)
        integer, intent(in) :: v
        integer :: left, right, mid
        left = 1
        right = n
        do while (left < right)
            mid = (left + right)/2
            if (v > c(mid)) then
                left = mid + 1
            else
                right = mid
            end if
        end do
        bsearch = 0
        if (v == c(left)) bsearch = left
    end function bsearch
end program a6q1
