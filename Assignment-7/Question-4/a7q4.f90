program a7q4
    implicit none
    integer, parameter :: n = 6
    integer :: i, k
    real(8) :: a(n,n+1), row(n+1), x(n), y(n), err
    open(10, file='in7q4.txt')
    open(20, file='out7q4.txt')
    do i = 1, n
        read(10,*) row
        a(maxloc(abs(row(1:n)), 1), :) = row
    end do
    write(20,*) 'Rearranged (diagonally dominant) system:'
    do i = 1, n
        write(20,'(7f7.1)') a(i,:)
    end do
    x = 0
    err = 1
    k = 0
    write(20,'(/,a)') ' Gauss-Seidel method, TOL = 1e-3'
    write(20,'(a)') '   k      x1        x2        x3        x4        x5        x6      Error'
    write(20,'(i4,6f10.6)') k, x
    do while (err >= 1d-3)
        k = k + 1
        y = x
        do i = 1, n
            x(i) = (a(i,n+1) - sum(a(i,1:n)*x) + a(i,i)*x(i))/a(i,i)
        end do
        err = maxval(abs(x - y))
        write(20,'(i4,7f10.6)') k, x, err
    end do
end program a7q4
